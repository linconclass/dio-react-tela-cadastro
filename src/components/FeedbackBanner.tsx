import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { FeedbackMessage } from '../types/auth';

interface FeedbackBannerProps {
  feedback: FeedbackMessage;
  onDismiss?: () => void;
}

const VARIANT_STYLES = {
  success: {
    container: 'border-[#23DD7A]/35 bg-[#23DD7A]/10 text-[#E6FFF0]',
    iconColor: 'text-[#23DD7A]',
    Icon: CheckCircle2,
    role: 'status' as const,
    live: 'polite' as const,
  },
  error: {
    container: 'border-[#E4105D]/45 bg-[#E4105D]/12 text-[#FFE5EE]',
    iconColor: 'text-[#FF5C93]',
    Icon: AlertCircle,
    role: 'alert' as const,
    live: 'assertive' as const,
  },
  info: {
    container: 'border-[#8647AD]/45 bg-[#8647AD]/15 text-[#F1E8FA]',
    iconColor: 'text-[#C695EA]',
    Icon: Info,
    role: 'status' as const,
    live: 'polite' as const,
  },
};

export function FeedbackBanner({ feedback, onDismiss }: FeedbackBannerProps) {
  const variant = VARIANT_STYLES[feedback.type];
  const Icon = variant.Icon;

  return (
    <div
      role={variant.role}
      aria-live={variant.live}
      className={`flex items-start gap-3 rounded-lg border px-4 py-3.5 text-sm ${variant.container}`}
    >
      <Icon
        className={`mt-0.5 h-5 w-5 shrink-0 ${variant.iconColor}`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{feedback.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed opacity-90">
          {feedback.message}
        </p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar mensagem"
          className="-mr-1.5 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-current opacity-75 transition-opacity duration-150 hover:opacity-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
