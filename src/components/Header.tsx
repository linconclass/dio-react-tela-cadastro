import type { AuthSession, AuthView } from '../types/auth';

interface HeaderProps {
  currentView: AuthView;
  session: AuthSession | null;
  onNavigate: (view: AuthView) => void;
  onLogout: () => void;
}

export function Header({
  currentView,
  session,
  onNavigate,
  onLogout,
}: HeaderProps) {
  const handlePrimaryAction = () => {
    if (currentView === 'home' && session) {
      onLogout();
      return;
    }
    if (currentView === 'register') {
      onNavigate('login');
      return;
    }
    onNavigate('register');
  };

  const primaryActionLabel =
    currentView === 'home' && session
      ? 'Sair'
      : currentView === 'register'
        ? 'Entrar'
        : 'Criar conta';

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#151515]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate(session ? 'home' : 'register')}
          className="shrink-0 whitespace-nowrap font-display text-2xl font-extrabold tracking-tight text-white transition-opacity duration-150 hover:opacity-90"
          aria-label="DIO — Voltar ao início"
        >
          dio<span className="text-[#E4105D]">.</span>
        </button>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-sm font-medium text-[#C5C0D6] md:flex"
        >
          <button
            type="button"
            onClick={() => onNavigate(session ? 'home' : 'register')}
            aria-current={currentView === 'home' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors duration-150 ${
              currentView === 'home'
                ? 'text-white underline decoration-[#E4105D] decoration-2 underline-offset-8'
                : 'hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            aria-current={currentView === 'login' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors duration-150 ${
              currentView === 'login'
                ? 'text-white underline decoration-[#E4105D] decoration-2 underline-offset-8'
                : 'hover:text-white'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('register')}
            aria-current={currentView === 'register' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap py-1 transition-colors duration-150 ${
              currentView === 'register'
                ? 'text-white underline decoration-[#E4105D] decoration-2 underline-offset-8'
                : 'hover:text-white'
            }`}
          >
            Cadastrar
          </button>
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="min-h-10 shrink-0 whitespace-nowrap rounded-full border border-white/20 bg-[#262038] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#E4105D] hover:bg-[#E4105D]"
          >
            {primaryActionLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
