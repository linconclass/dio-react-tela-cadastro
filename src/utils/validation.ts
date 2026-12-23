import type { RegisterOptions } from 'react-hook-form';
import type { LoginFormValues, RegisterFormValues } from '../types/auth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_COMPLEXITY_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

export const registerValidationRules = {
  fullName: {
    required: 'Informe seu nome completo para continuar.',
    validate: (value: string) => {
      const normalized = value.trim().replace(/\s+/g, ' ');
      if (normalized.length < 3) {
        return 'O nome deve ter pelo menos 3 caracteres.';
      }
      if (!normalized.includes(' ')) {
        return 'Digite nome e sobrenome (ex.: Ana Souza).';
      }
      return true;
    },
  } satisfies RegisterOptions<RegisterFormValues, 'fullName'>,

  email: {
    required: 'Informe seu endereço de e-mail.',
    pattern: {
      value: EMAIL_PATTERN,
      message: 'Digite um e-mail válido (ex.: nome@dominio.com).',
    },
  } satisfies RegisterOptions<RegisterFormValues, 'email'>,

  password: {
    required: 'Crie uma senha para proteger sua conta.',
    minLength: {
      value: 8,
      message: 'A senha precisa ter no mínimo 8 caracteres.',
    },
    pattern: {
      value: PASSWORD_COMPLEXITY_PATTERN,
      message: 'Use pelo menos uma letra e um número na senha.',
    },
  } satisfies RegisterOptions<RegisterFormValues, 'password'>,

  confirmPassword: (
    getPassword: () => string
  ): RegisterOptions<RegisterFormValues, 'confirmPassword'> => ({
    required: 'Confirme sua senha para validar o cadastro.',
    validate: (value: string) =>
      value === getPassword() || 'As senhas informadas não coincidem.',
  }),

  acceptTerms: {
    validate: (checked: boolean) =>
      checked || 'É necessário aceitar os termos e políticas da DIO.',
  } satisfies RegisterOptions<RegisterFormValues, 'acceptTerms'>,
};

export const loginValidationRules = {
  email: {
    required: 'Informe seu e-mail cadastrado.',
    pattern: {
      value: EMAIL_PATTERN,
      message: 'Digite um e-mail válido.',
    },
  } satisfies RegisterOptions<LoginFormValues, 'email'>,

  password: {
    required: 'Informe sua senha.',
    minLength: {
      value: 6,
      message: 'A senha deve conter pelo menos 6 caracteres.',
    },
  } satisfies RegisterOptions<LoginFormValues, 'password'>,
};

export interface PasswordStrength {
  score: 0 | 1 | 2 | 3;
  label: 'Muito curta' | 'Fraca' | 'Média' | 'Forte';
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  if (!password || password.length < 6) {
    return { score: 0, label: 'Muito curta' };
  }

  let points = 0;
  if (password.length >= 8) points += 1;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) points += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) points += 1;

  if (points <= 1) return { score: 1, label: 'Fraca' };
  if (points === 2) return { score: 2, label: 'Média' };
  return { score: 3, label: 'Forte' };
}
