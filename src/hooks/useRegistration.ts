import { useCallback, useEffect, useState } from 'react';
import { AuthApiError, loginUser, registerUser } from '../services/api';
import type {
  AuthSession,
  AuthView,
  FeedbackMessage,
  LoginFormValues,
  RegisterFormValues,
} from '../types/auth';

const SESSION_STORAGE_KEY = 'dio_clone_active_session_v1';

function loadPersistedSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed?.user?.email || !parsed?.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

function persistSession(session: AuthSession | null): void {
  try {
    if (!session) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignora bloqueios de armazenamento no navegador.
  }
}

export interface SubmitOutcome {
  ok: boolean;
  fieldError?: {
    field: 'fullName' | 'email' | 'password' | 'confirmPassword';
    message: string;
  };
}

export function useRegistration() {
  const [session, setSession] = useState<AuthSession | null>(() =>
    loadPersistedSession()
  );
  const [currentView, setCurrentView] = useState<AuthView>('register');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [registrationCompleted, setRegistrationCompleted] = useState(false);
  const [lastRegisteredEmail, setLastRegisteredEmail] = useState('');
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);

  useEffect(() => {
    if (!rememberSession) {
      persistSession(null);
      return;
    }
    if (session) {
      persistSession(session);
    }
  }, [rememberSession, session]);

  const clearFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  const navigateTo = useCallback((view: AuthView) => {
    setCurrentView(view);
    setFeedback(null);
    if (view !== 'register') {
      setRegistrationCompleted(false);
    }
  }, []);

  const submitRegistration = useCallback(
    async (values: RegisterFormValues): Promise<SubmitOutcome> => {
      setIsSubmitting(true);
      setFeedback(null);

      try {
        const response = await registerUser({
          name: values.fullName,
          email: values.email,
          password: values.password,
        });

        const nextSession: AuthSession = {
          user: response.user,
          token: response.token,
          mode: response.mode,
          authenticatedAt: new Date().toISOString(),
        };

        setSession(nextSession);
        setLastRegisteredEmail(response.user.email);
        setRegistrationCompleted(true);

        if (rememberSession) {
          persistSession(nextSession);
        }

        setFeedback({
          type: 'success',
          title: 'Cadastro concluído com sucesso',
          message:
            response.mode === 'mock'
              ? `${response.user.name}, sua conta foi criada em modo simulado local e já está pronta para acesso.`
              : response.message,
        });

        return { ok: true };
      } catch (error) {
        if (error instanceof AuthApiError) {
          setFeedback({
            type: 'error',
            title: 'Não foi possível concluir o cadastro',
            message: error.message,
          });
          return {
            ok: false,
            fieldError: error.field
              ? { field: error.field, message: error.message }
              : undefined,
          };
        }

        setFeedback({
          type: 'error',
          title: 'Erro inesperado',
          message:
            'Falha ao processar o cadastro. Tente novamente em alguns instantes.',
        });
        return { ok: false };
      } finally {
        setIsSubmitting(false);
      }
    },
    [rememberSession]
  );

  const submitLogin = useCallback(
    async (values: LoginFormValues): Promise<SubmitOutcome> => {
      setIsSubmitting(true);
      setFeedback(null);

      try {
        const response = await loginUser({
          email: values.email,
          password: values.password,
        });

        const nextSession: AuthSession = {
          user: response.user,
          token: response.token,
          mode: response.mode,
          authenticatedAt: new Date().toISOString(),
        };

        setSession(nextSession);
        if (rememberSession) {
          persistSession(nextSession);
        }

        setCurrentView('home');
        setFeedback({
          type: 'success',
          title: 'Acesso autorizado',
          message: response.message,
        });

        return { ok: true };
      } catch (error) {
        const message =
          error instanceof AuthApiError
            ? error.message
            : 'Não foi possível validar suas credenciais.';

        setFeedback({
          type: 'error',
          title: 'Falha ao entrar',
          message,
        });

        return { ok: false };
      } finally {
        setIsSubmitting(false);
      }
    },
    [rememberSession]
  );

  const logout = useCallback(() => {
    setSession(null);
    setRegistrationCompleted(false);
    persistSession(null);
    setCurrentView('login');
    setFeedback({
      type: 'info',
      title: 'Sessão encerrada',
      message: 'Você saiu da sua conta. Faça login novamente quando desejar.',
    });
  }, []);

  const resetRegistrationFlow = useCallback(() => {
    setRegistrationCompleted(false);
    setFeedback(null);
  }, []);

  return {
    session,
    currentView,
    isSubmitting,
    rememberSession,
    setRememberSession,
    registrationCompleted,
    lastRegisteredEmail,
    feedback,
    clearFeedback,
    navigateTo,
    submitRegistration,
    submitLogin,
    logout,
    resetRegistrationFlow,
  };
}
