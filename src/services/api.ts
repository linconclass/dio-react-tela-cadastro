import axios, { AxiosError } from 'axios';
import type {
  ApiErrorResponse,
  ApiMode,
  AuthSuccessResponse,
  LoginPayload,
  RegisterPayload,
  UserProfile,
} from '../types/auth';

const MOCK_USERS_STORAGE_KEY = 'dio_clone_registered_users_v1';

interface StoredMockUser extends UserProfile {
  password: string;
}

const DEFAULT_API_BASE_URL = 'http://localhost:8001';
const CONFIGURED_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;
const FORCE_MOCK_MODE =
  import.meta.env.VITE_USE_MOCK_API === 'true' ||
  !import.meta.env.VITE_API_BASE_URL;

export const apiClient = axios.create({
  baseURL: CONFIGURED_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export class AuthApiError extends Error {
  public readonly code: ApiErrorResponse['code'];
  public readonly status: number;
  public readonly field?: ApiErrorResponse['field'];

  constructor(details: ApiErrorResponse) {
    super(details.message);
    this.name = 'AuthApiError';
    this.code = details.code;
    this.status = details.status;
    this.field = details.field;
  }
}

export function getConfiguredApiMode(): ApiMode {
  return FORCE_MOCK_MODE ? 'mock' : 'api';
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `dio-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function toPublicProfile(record: StoredMockUser): UserProfile {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
    track: record.track,
    xp: record.xp,
    level: record.level,
  };
}

function readMockUsers(): StoredMockUser[] {
  const seedUsers: StoredMockUser[] = [
    {
      id: 'dio-seed-001',
      name: 'Mariana Costa',
      email: 'aluno@dio.me',
      password: 'Dio2026',
      createdAt: '2026-01-15T12:00:00.000Z',
      track: 'Formação React Developer',
      xp: 4820,
      level: 14,
    },
  ];

  try {
    const raw = window.localStorage.getItem(MOCK_USERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        MOCK_USERS_STORAGE_KEY,
        JSON.stringify(seedUsers)
      );
      return seedUsers;
    }
    const parsed = JSON.parse(raw) as StoredMockUser[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : seedUsers;
  } catch {
    return seedUsers;
  }
}

function writeMockUsers(users: StoredMockUser[]): void {
  try {
    window.localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignora falhas de cota ou modo privado no navegador.
  }
}

async function mockRegister(
  payload: RegisterPayload
): Promise<AuthSuccessResponse> {
  await wait(780);

  const normalizedEmail = payload.email.trim().toLowerCase();
  const users = readMockUsers();

  const existingUser = users.find(
    (item) => item.email.toLowerCase() === normalizedEmail
  );

  if (existingUser) {
    throw new AuthApiError({
      message:
        'Este e-mail já está cadastrado na plataforma. Faça login ou utilize outro endereço.',
      code: 'EMAIL_ALREADY_EXISTS',
      status: 409,
      field: 'email',
    });
  }

  const createdRecord: StoredMockUser = {
    id: createId(),
    name: payload.name.trim().replace(/\s+/g, ' '),
    email: normalizedEmail,
    password: payload.password,
    createdAt: new Date().toISOString(),
    track: 'Formação React & TypeScript',
    xp: 250,
    level: 1,
  };

  writeMockUsers([...users, createdRecord]);

  return {
    user: toPublicProfile(createdRecord),
    token: `dio-mock-token-${createdRecord.id}`,
    mode: 'mock',
    message: 'Conta criada com sucesso! Bem-vindo(a) à plataforma DIO.',
  };
}

async function mockLogin(payload: LoginPayload): Promise<AuthSuccessResponse> {
  await wait(650);

  const normalizedEmail = payload.email.trim().toLowerCase();
  const users = readMockUsers();

  const matchedUser = users.find(
    (item) =>
      item.email.toLowerCase() === normalizedEmail &&
      item.password === payload.password
  );

  if (!matchedUser) {
    throw new AuthApiError({
      message:
        'E-mail ou senha inválidos. Verifique os dados informados ou crie uma nova conta.',
      code: 'INVALID_CREDENTIALS',
      status: 401,
    });
  }

  return {
    user: toPublicProfile(matchedUser),
    token: `dio-mock-token-${matchedUser.id}`,
    mode: 'mock',
    message: `Login realizado com sucesso. Olá, ${matchedUser.name.split(' ')[0]}!`,
  };
}

function isNetworkUnavailableError(error: unknown): boolean {
  if (!axios.isAxiosError(error)) {
    return false;
  }
  return (
    !error.response ||
    error.code === 'ERR_NETWORK' ||
    error.code === 'ECONNABORTED' ||
    error.code === 'ERR_CONNECTION_REFUSED'
  );
}

function normalizeAxiosError(error: AxiosError<Partial<ApiErrorResponse>>): AuthApiError {
  const status = error.response?.status ?? 500;
  const serverMessage = error.response?.data?.message;

  if (status === 409) {
    return new AuthApiError({
      message:
        serverMessage ||
        'Este e-mail já está em uso. Tente acessar sua conta pela tela de login.',
      code: 'EMAIL_ALREADY_EXISTS',
      status: 409,
      field: 'email',
    });
  }

  if (status === 401) {
    return new AuthApiError({
      message: serverMessage || 'Credenciais inválidas. Confira seu e-mail e senha.',
      code: 'INVALID_CREDENTIALS',
      status: 401,
    });
  }

  return new AuthApiError({
    message:
      serverMessage ||
      'Não foi possível concluir a requisição agora. Tente novamente em instantes.',
    code: 'UNKNOWN_ERROR',
    status,
  });
}

export async function registerUser(
  payload: RegisterPayload
): Promise<AuthSuccessResponse> {
  if (FORCE_MOCK_MODE) {
    return mockRegister(payload);
  }

  try {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const existing = await apiClient.get<UserProfile[]>('/users', {
      params: { email: normalizedEmail },
    });

    if (Array.isArray(existing.data) && existing.data.length > 0) {
      throw new AuthApiError({
        message:
          'Este e-mail já está cadastrado na API. Faça login ou informe outro e-mail.',
        code: 'EMAIL_ALREADY_EXISTS',
        status: 409,
        field: 'email',
      });
    }

    const { data } = await apiClient.post<Partial<UserProfile>>('/users', {
      name: payload.name.trim().replace(/\s+/g, ' '),
      email: normalizedEmail,
      password: payload.password,
      createdAt: new Date().toISOString(),
      track: 'Formação React & TypeScript',
      xp: 250,
      level: 1,
    });

    const user: UserProfile = {
      id: String(data.id ?? createId()),
      name: data.name ?? payload.name.trim(),
      email: data.email ?? normalizedEmail,
      createdAt: data.createdAt ?? new Date().toISOString(),
      track: data.track ?? 'Formação React & TypeScript',
      xp: data.xp ?? 250,
      level: data.level ?? 1,
    };

    return {
      user,
      token: `dio-api-token-${user.id}`,
      mode: 'api',
      message: 'Conta criada e sincronizada com a API com sucesso!',
    };
  } catch (error) {
    if (error instanceof AuthApiError) {
      throw error;
    }
    if (isNetworkUnavailableError(error)) {
      return mockRegister(payload);
    }
    if (axios.isAxiosError(error)) {
      throw normalizeAxiosError(error);
    }
    throw new AuthApiError({
      message: 'Ocorreu um erro inesperado ao criar sua conta.',
      code: 'UNKNOWN_ERROR',
      status: 500,
    });
  }
}

export async function loginUser(
  payload: LoginPayload
): Promise<AuthSuccessResponse> {
  if (FORCE_MOCK_MODE) {
    return mockLogin(payload);
  }

  try {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const { data } = await apiClient.get<Array<UserProfile & { password?: string }>>(
      '/users',
      {
        params: {
          email: normalizedEmail,
          password: payload.password,
        },
      }
    );

    const matched = Array.isArray(data) ? data[0] : undefined;

    if (!matched) {
      throw new AuthApiError({
        message: 'E-mail ou senha inválidos. Verifique suas credenciais.',
        code: 'INVALID_CREDENTIALS',
        status: 401,
      });
    }

    const user: UserProfile = {
      id: String(matched.id),
      name: matched.name,
      email: matched.email,
      createdAt: matched.createdAt ?? new Date().toISOString(),
      track: matched.track ?? 'Formação React & TypeScript',
      xp: matched.xp ?? 250,
      level: matched.level ?? 1,
    };

    return {
      user,
      token: `dio-api-token-${user.id}`,
      mode: 'api',
      message: `Sessão iniciada com sucesso. Olá, ${user.name.split(' ')[0]}!`,
    };
  } catch (error) {
    if (error instanceof AuthApiError) {
      throw error;
    }
    if (isNetworkUnavailableError(error)) {
      return mockLogin(payload);
    }
    if (axios.isAxiosError(error)) {
      throw normalizeAxiosError(error);
    }
    throw new AuthApiError({
      message: 'Ocorreu um erro inesperado ao autenticar.',
      code: 'UNKNOWN_ERROR',
      status: 500,
    });
  }
}
