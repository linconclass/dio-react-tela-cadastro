import { useState } from 'react';
import { Check, LogOut, UserPlus } from 'lucide-react';
import type { AuthSession, FeedbackMessage } from '../types/auth';
import { FeedbackBanner } from './FeedbackBanner';

interface HomeDashboardProps {
  session: AuthSession;
  feedback: FeedbackMessage | null;
  onDismissFeedback: () => void;
  onLogout: () => void;
  onGoToRegister: () => void;
}

interface TrackLesson {
  id: string;
  module: string;
  title: string;
  duration: string;
  xpReward: number;
}

const INITIAL_LESSONS: TrackLesson[] = [
  {
    id: 'lesson-1',
    module: '01.',
    title: 'Arquitetura de componentes React e separação de camadas',
    duration: '35 min',
    xpReward: 150,
  },
  {
    id: 'lesson-2',
    module: '02.',
    title: 'Formulários performáticos e acessíveis com React Hook Form',
    duration: '45 min',
    xpReward: 200,
  },
  {
    id: 'lesson-3',
    module: '03.',
    title: 'Integração HTTP tipada com Axios e tratamento de erros',
    duration: '40 min',
    xpReward: 200,
  },
  {
    id: 'lesson-4',
    module: '04.',
    title: 'Publicação do desafio trilha-react-desafio-3 no GitHub',
    duration: '25 min',
    xpReward: 300,
  },
];

export function HomeDashboard({
  session,
  feedback,
  onDismissFeedback,
  onLogout,
  onGoToRegister,
}: HomeDashboardProps) {
  const [completedIds, setCompletedIds] = useState<string[]>(['lesson-1']);

  const toggleLesson = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const earnedXp = INITIAL_LESSONS.filter((lesson) =>
    completedIds.includes(lesson.id)
  ).reduce((sum, lesson) => sum + lesson.xpReward, 0);

  const totalXp = session.user.xp + earnedXp;
  const progressPercent = Math.round(
    (completedIds.length / INITIAL_LESSONS.length) * 100
  );

  const initials = session.user.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="space-y-8">
      {feedback && (
        <FeedbackBanner feedback={feedback} onDismiss={onDismissFeedback} />
      )}

      <section
        aria-labelledby="home-welcome-title"
        className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#262038] p-6 sm:p-8 lg:flex-row lg:items-center"
      >
        <div className="flex items-start gap-4 sm:items-center">
          <div
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#23DD7A] bg-[#1E192C] font-display text-lg font-bold text-white"
          >
            {initials || 'DI'}
          </div>
          <div className="space-y-1">
            <h1
              id="home-welcome-title"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Olá, {session.user.name}
            </h1>
            <p className="text-sm text-[#C5C0D6]">
              {session.user.email} <span aria-hidden="true">·</span>{' '}
              {session.user.track}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onGoToRegister}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/5"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Nova conta</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#E4105D] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C90D52]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Encerrar sessão</span>
          </button>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        <section
          aria-labelledby="track-lessons-heading"
          className="rounded-xl border border-white/10 bg-[#262038] p-6 sm:p-8 lg:col-span-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h2
                id="track-lessons-heading"
                className="font-display text-xl font-bold text-white"
              >
                Trilha React Developer
              </h2>
              <p className="mt-1 text-sm text-[#B3ADC6]">
                Marque as etapas concluídas para atualizar seu progresso na
                formação.
              </p>
            </div>
            <span className="text-sm font-semibold text-[#23DD7A] tabular-nums">
              {progressPercent}% concluído
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Progresso na trilha React Developer"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#1E192C]"
          >
            <div
              className="h-full rounded-full bg-[#23DD7A] transition-transform duration-200 origin-left"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>

          <ul className="mt-6 divide-y divide-white/10">
            {INITIAL_LESSONS.map((lesson) => {
              const isDone = completedIds.includes(lesson.id);
              return (
                <li key={lesson.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleLesson(lesson.id)}
                    aria-pressed={isDone}
                    className="flex w-full items-start justify-between gap-4 text-left transition-opacity duration-150 hover:opacity-95"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150 ${
                          isDone
                            ? 'border-[#23DD7A] bg-[#23DD7A] text-[#151515]'
                            : 'border-white/30 bg-[#1E192C] text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isDone ? 'text-[#B3ADC6] line-through' : 'text-white'
                          }`}
                        >
                          <span className="mr-1.5 tabular-nums text-[#E4105D]">
                            {lesson.module}
                          </span>
                          {lesson.title}
                        </p>
                        <p className="mt-1 text-xs text-[#A8A1BE] tabular-nums">
                          {lesson.duration} <span aria-hidden="true">·</span> +
                          {lesson.xpReward} XP
                        </p>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <aside
          aria-labelledby="profile-summary-heading"
          className="rounded-xl border border-white/10 bg-[#262038] p-6 sm:p-8 lg:col-span-4"
        >
          <h2
            id="profile-summary-heading"
            className="font-display text-xl font-bold text-white"
          >
            Resumo da conta
          </h2>

          <dl className="mt-6 divide-y divide-white/10 text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#B3ADC6]">Experiência acumulada</dt>
              <dd className="font-semibold text-white tabular-nums">
                {totalXp.toLocaleString('pt-BR')} XP
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#B3ADC6]">Nível atual</dt>
              <dd className="font-semibold text-white tabular-nums">
                Nível {session.user.level}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#B3ADC6]">Etapas concluídas</dt>
              <dd className="font-semibold text-white tabular-nums">
                {completedIds.length} de {INITIAL_LESSONS.length}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[#B3ADC6]">Origem dos dados</dt>
              <dd className="font-semibold text-white">
                {session.mode === 'api' ? 'API REST' : 'Simulação local'}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
