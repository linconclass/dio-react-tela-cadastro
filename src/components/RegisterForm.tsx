import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import type { SubmitOutcome } from '../hooks/useRegistration';
import type { AuthSession, RegisterFormValues } from '../types/auth';
import {
  evaluatePasswordStrength,
  registerValidationRules,
} from '../utils/validation';

interface RegisterFormProps {
  isSubmitting: boolean;
  rememberSession: boolean;
  registrationCompleted: boolean;
  session: AuthSession | null;
  onToggleRemember: (remember: boolean) => void;
  onSubmitForm: (values: RegisterFormValues) => Promise<SubmitOutcome>;
  onGoToLogin: () => void;
  onGoToHome: () => void;
  onRegisterAnother: () => void;
}

const STRENGTH_BAR_COLORS = [
  'bg-white/15',
  'bg-[#E4105D]',
  'bg-amber-400',
  'bg-[#23DD7A]',
] as const;

export function RegisterForm({
  isSubmitting,
  rememberSession,
  registrationCompleted,
  session,
  onToggleRemember,
  onSubmitForm,
  onGoToLogin,
  onGoToHome,
  onRegisterAnother,
}: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setError,
    reset,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    mode: 'onBlur',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const watchedPassword = watch('password');
  const passwordStrength = evaluatePasswordStrength(watchedPassword);

  const handleValidSubmit = async (values: RegisterFormValues) => {
    const outcome = await onSubmitForm(values);
    if (!outcome.ok && outcome.fieldError) {
      setError(outcome.fieldError.field, {
        type: 'server',
        message: outcome.fieldError.message,
      });
    }
  };

  const handleStartNewRegistration = () => {
    reset();
    onRegisterAnother();
  };

  if (registrationCompleted && session) {
    return (
      <div className="space-y-6">
        <div className="space-y-3 border-b border-white/10 pb-5">
          <div className="flex items-center gap-2.5 text-[#23DD7A]">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold">
              Perfil pronto na plataforma DIO
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#D8D3E8]">
            Sua conta foi criada para{' '}
            <strong className="font-semibold text-white">
              {session.user.name}
            </strong>{' '}
            ({session.user.email}). Agora você pode explorar a área logada ou
            testar o fluxo de login com suas credenciais.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onGoToHome}
            className="dio-cta-ring flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#E4105D] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C90D52]"
          >
            <span>Acessar plataforma</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoToLogin}
            className="min-h-11 flex-1 rounded-full border border-white/20 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/5"
          >
            Ir para login
          </button>
        </div>

        <button
          type="button"
          onClick={handleStartNewRegistration}
          className="text-xs font-medium text-[#B3ADC6] underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-white"
        >
          Cadastrar outra conta
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(handleValidSubmit)}
      noValidate
      className="space-y-5"
    >
      <div className="space-y-1.5">
        <label
          htmlFor="register-fullName"
          className="block text-sm font-medium text-[#E7E3F3]"
        >
          Nome completo
        </label>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8647AD]"
            aria-hidden="true"
          />
          <input
            id="register-fullName"
            type="text"
            autoComplete="name"
            placeholder="Ex.: Ana Paula Souza"
            aria-invalid={errors.fullName ? 'true' : 'false'}
            aria-describedby={
              errors.fullName ? 'register-fullName-error' : undefined
            }
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border bg-[#1E192C] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-[#7E7896] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors.fullName
                ? 'border-[#E4105D]'
                : 'border-white/15 hover:border-white/30 focus:border-[#8647AD]'
            }`}
            {...register('fullName', registerValidationRules.fullName)}
          />
        </div>
        {errors.fullName && (
          <p
            id="register-fullName-error"
            role="alert"
            className="text-xs font-medium text-[#FF7AA8]"
          >
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="register-email"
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
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="seu.nome@email.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border bg-[#1E192C] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-[#7E7896] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors.email
                ? 'border-[#E4105D]'
                : 'border-white/15 hover:border-white/30 focus:border-[#8647AD]'
            }`}
            {...register('email', registerValidationRules.email)}
          />
        </div>
        {errors.email && (
          <p
            id="register-email-error"
            role="alert"
            className="text-xs font-medium text-[#FF7AA8]"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="register-password"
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
            id="register-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Mínimo de 8 caracteres (letras e números)"
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={
              errors.password
                ? 'register-password-error register-password-hint'
                : 'register-password-hint'
            }
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border bg-[#1E192C] py-2.5 pl-10 pr-12 text-sm text-white placeholder:text-[#7E7896] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors.password
                ? 'border-[#E4105D]'
                : 'border-white/15 hover:border-white/30 focus:border-[#8647AD]'
            }`}
            {...register('password', registerValidationRules.password)}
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

        <div
          id="register-password-hint"
          className="flex items-center justify-between gap-3 pt-0.5"
        >
          <div
            aria-hidden="true"
            className="grid flex-1 grid-cols-3 gap-1.5"
          >
            {[1, 2, 3].map((level) => (
              <span
                key={level}
                className={`h-1 rounded-full transition-colors duration-150 ${
                  passwordStrength.score >= level
                    ? STRENGTH_BAR_COLORS[passwordStrength.score]
                    : 'bg-white/10'
                }`}
              />
            ))}
          </div>
          <span className="shrink-0 text-xs text-[#A8A1BE]">
            Força: {watchedPassword ? passwordStrength.label : 'Aguardando'}
          </span>
        </div>

        {errors.password && (
          <p
            id="register-password-error"
            role="alert"
            className="text-xs font-medium text-[#FF7AA8]"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="register-confirmPassword"
          className="block text-sm font-medium text-[#E7E3F3]"
        >
          Confirmar senha
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8647AD]"
            aria-hidden="true"
          />
          <input
            id="register-confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repita a senha informada"
            aria-invalid={errors.confirmPassword ? 'true' : 'false'}
            aria-describedby={
              errors.confirmPassword
                ? 'register-confirmPassword-error'
                : undefined
            }
            disabled={isSubmitting}
            className={`min-h-11 w-full rounded-lg border bg-[#1E192C] py-2.5 pl-10 pr-12 text-sm text-white placeholder:text-[#7E7896] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors.confirmPassword
                ? 'border-[#E4105D]'
                : 'border-white/15 hover:border-white/30 focus:border-[#8647AD]'
            }`}
            {...register(
              'confirmPassword',
              registerValidationRules.confirmPassword(() =>
                getValues('password')
              )
            )}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            aria-label={
              showConfirmPassword
                ? 'Ocultar confirmação de senha'
                : 'Mostrar confirmação de senha'
            }
            aria-pressed={showConfirmPassword}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[#B3ADC6] transition-colors duration-150 hover:text-white"
          >
            {showConfirmPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p
            id="register-confirmPassword-error"
            role="alert"
            className="text-xs font-medium text-[#FF7AA8]"
          >
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="space-y-3 pt-1">
        <div>
          <label
            htmlFor="register-acceptTerms"
            className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#C5C0D6]"
          >
            <input
              id="register-acceptTerms"
              type="checkbox"
              disabled={isSubmitting}
              aria-invalid={errors.acceptTerms ? 'true' : 'false'}
              aria-describedby={
                errors.acceptTerms ? 'register-acceptTerms-error' : undefined
              }
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/25 bg-[#1E192C] accent-[#E4105D]"
              {...register('acceptTerms', registerValidationRules.acceptTerms)}
            />
            <span>
              Declaro que li e aceito as{' '}
              <span className="font-medium text-white">
                Políticas de Privacidade
              </span>{' '}
              e os{' '}
              <span className="font-medium text-white">Termos de Uso</span> da
              DIO.
            </span>
          </label>
          {errors.acceptTerms && (
            <p
              id="register-acceptTerms-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#FF7AA8]"
            >
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

        <label
          htmlFor="register-rememberSession"
          className="flex cursor-pointer items-center gap-3 text-xs text-[#A8A1BE]"
        >
          <input
            id="register-rememberSession"
            type="checkbox"
            checked={rememberSession}
            disabled={isSubmitting}
            onChange={(event) => onToggleRemember(event.target.checked)}
            className="h-4 w-4 shrink-0 rounded border-white/25 bg-[#1E192C] accent-[#8647AD]"
          />
          <span>Manter minha sessão salva neste navegador</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="dio-cta-ring flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#E4105D] px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#C90D52] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Criando minha conta...</span>
          </>
        ) : (
          <span>Criar minha conta grátis</span>
        )}
      </button>
    </form>
  );
}
