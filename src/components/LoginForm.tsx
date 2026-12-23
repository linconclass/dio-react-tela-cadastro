import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import type { SubmitOutcome } from '../hooks/useRegistration';
import type { LoginFormValues } from '../types/auth';
import { loginValidationRules } from '../utils/validation';

interface LoginFormProps {
  defaultEmail: string;
  isSubmitting: boolean;
  rememberSession: boolean;
  onToggleRemember: (remember: boolean) => void;
  onSubmitForm: (values: LoginFormValues) => Promise<SubmitOutcome>;
}

export function LoginForm({
  defaultEmail,
  isSubmitting,
  rememberSession,
  onToggleRemember,
  onSubmitForm,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    mode: 'onBlur',
    defaultValues: {
      email: defaultEmail,
      password: '',
    },
  });

  const handleFillDemoAccount = () => {
    setValue('email', 'aluno@dio.me', { shouldValidate: true });
    setValue('password', 'Dio2026', { shouldValidate: true });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmitForm)}
      noValidate
      className="space-y-5"
    >
      <div className="space-y-1.5">
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-[#E7E3F3]"
        >
          E-mail
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8647AD]"
            aria-hidden="true"
          />
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="seu.nome@email.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border bg-[#1E192C] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-[#7E7896] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors.email
                ? 'border-[#E4105D]'
                : 'border-white/15 hover:border-white/30 focus:border-[#8647AD]'
            }`}
            {...register('email', loginValidationRules.email)}
          />
        </div>
        {errors.email && (
          <p
            id="login-email-error"
            role="alert"
            className="text-xs font-medium text-[#FF7AA8]"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="login-password"
          className="block text-sm font-medium text-[#E7E3F3]"
        >
          Senha
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8647AD]"
            aria-hidden="true"
          />
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Digite sua senha"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={
              errors.password ? 'login-password-error' : undefined
            }
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border bg-[#1E192C] py-2.5 pl-10 pr-12 text-sm text-white placeholder:text-[#7E7896] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors.password
                ? 'border-[#E4105D]'
                : 'border-white/15 hover:border-white/30 focus:border-[#8647AD]'
            }`}
            {...register('password', loginValidationRules.password)}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            aria-pressed={showPassword}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[#B3ADC6] transition-colors duration-150 hover:text-white"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.password && (
          <p
            id="login-password-error"
            role="alert"
            className="text-xs font-medium text-[#FF7AA8]"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <label
          htmlFor="login-rememberSession"
          className="flex cursor-pointer items-center gap-2.5 text-[#A8A1BE]"
        >
          <input
            id="login-rememberSession"
            type="checkbox"
            checked={rememberSession}
            disabled={isSubmitting}
            onChange={(event) => onToggleRemember(event.target.checked)}
            className="h-4 w-4 shrink-0 rounded border-white/25 bg-[#1E192C] accent-[#8647AD]"
          />
          <span>Manter conectado</span>
        </label>

        <button
          type="button"
          onClick={handleFillDemoAccount}
          className="font-medium text-[#23DD7A] underline decoration-[#23DD7A]/40 underline-offset-4 transition-colors duration-150 hover:text-[#65F0A4]"
        >
          Usar conta de teste
        </button>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="dio-cta-ring flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#E4105D] px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#C90D52] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Validando acesso...</span>
          </>
        ) : (
          <span>Entrar na plataforma</span>
        )}
      </button>
    </form>
  );
}
