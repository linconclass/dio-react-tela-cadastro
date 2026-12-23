import { AuthCard } from './components/AuthCard';
import { BrandHero } from './components/BrandHero';
import { FeedbackBanner } from './components/FeedbackBanner';
import { Header } from './components/Header';
import { HomeDashboard } from './components/HomeDashboard';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { useRegistration } from './hooks/useRegistration';

export default function App() {
  const {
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
  } = useRegistration();

  const effectiveView =
    currentView === 'home' && !session ? 'login' : currentView;

  return (
    <div className="flex min-h-screen flex-col bg-[#1E192C] text-[#F5F4F8]">
      <Header
        currentView={effectiveView}
        session={session}
        onNavigate={navigateTo}
        onLogout={logout}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {effectiveView === 'home' && session ? (
          <HomeDashboard
            session={session}
            feedback={feedback}
            onDismissFeedback={clearFeedback}
            onLogout={logout}
            onGoToRegister={() => navigateTo('register')}
          />
        ) : (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <BrandHero
                mode={effectiveView === 'login' ? 'login' : 'register'}
              />
            </div>

            <div className="lg:col-span-5">
              {effectiveView === 'register' ? (
                <AuthCard
                  title="Comece agora grátis"
                  subtitle="Crie sua conta e make the change."
                  feedbackSlot={
                    feedback ? (
                      <FeedbackBanner
                        feedback={feedback}
                        onDismiss={clearFeedback}
                      />
                    ) : undefined
                  }
                  footer={
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>Já tenho conta.</span>
                      <button
                        type="button"
                        onClick={() => navigateTo('login')}
                        className="font-semibold text-[#23DD7A] transition-colors duration-150 hover:text-[#65F0A4]"
                      >
                        Fazer login
                      </button>
                    </div>
                  }
                >
                  <RegisterForm
                    isSubmitting={isSubmitting}
                    rememberSession={rememberSession}
                    registrationCompleted={registrationCompleted}
                    session={session}
                    onToggleRemember={setRememberSession}
                    onSubmitForm={submitRegistration}
                    onGoToLogin={() => navigateTo('login')}
                    onGoToHome={() => navigateTo('home')}
                    onRegisterAnother={resetRegistrationFlow}
                  />
                </AuthCard>
              ) : (
                <AuthCard
                  title="Faça seu login"
                  subtitle="Acesse sua conta para continuar sua jornada na DIO."
                  feedbackSlot={
                    feedback ? (
                      <FeedbackBanner
                        feedback={feedback}
                        onDismiss={clearFeedback}
                      />
                    ) : undefined
                  }
                  footer={
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>Ainda não tem conta?</span>
                      <button
                        type="button"
                        onClick={() => navigateTo('register')}
                        className="font-semibold text-[#23DD7A] transition-colors duration-150 hover:text-[#65F0A4]"
                      >
                        Criar conta grátis
                      </button>
                    </div>
                  }
                >
                  <LoginForm
                    defaultEmail={lastRegisteredEmail}
                    isSubmitting={isSubmitting}
                    rememberSession={rememberSession}
                    onToggleRemember={setRememberSession}
                    onSubmitForm={submitLogin}
                  />
                </AuthCard>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#151515]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-[#9D96B5] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            Desafio DIO — Tela de Cadastro em React, TypeScript e React Hook
            Form.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('register')}
              className="transition-colors duration-150 hover:text-white"
            >
              Cadastro
            </button>
            <button
              type="button"
              onClick={() => navigateTo('login')}
              className="transition-colors duration-150 hover:text-white"
            >
              Login
            </button>
            {session && (
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="transition-colors duration-150 hover:text-white"
              >
                Área logada
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
