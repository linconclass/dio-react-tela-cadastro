import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  subtitle: string;
  feedbackSlot?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  feedbackSlot,
  children,
  footer,
}: AuthCardProps) {
  return (
    <section
      aria-labelledby="auth-card-title"
      className="w-full rounded-xl border border-white/10 bg-[#262038] p-6 sm:p-8"
    >
      <header className="space-y-2">
        <h2
          id="auth-card-title"
          className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]"
        >
          {title}
        </h2>
        <p className="text-sm leading-relaxed text-[#C5C0D6]">{subtitle}</p>
      </header>

      {feedbackSlot && <div className="mt-5">{feedbackSlot}</div>}

      <div className="mt-6">{children}</div>

      {footer && (
        <footer className="mt-6 border-t border-white/10 pt-5 text-sm text-[#B3ADC6]">
          {footer}
        </footer>
      )}
    </section>
  );
}
