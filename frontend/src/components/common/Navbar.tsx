import { Menu, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '@contexts/AuthContext';
import { ROUTES } from '@utils/constants';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  onMenuToggle: () => void;
}

const Navbar = ({ onMenuToggle }: NavbarProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel lg:hidden h-14">
      <div className="flex h-14 items-center justify-between px-4">
        <button
          onClick={onMenuToggle}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/80 hover:bg-secondary transition-colors"
        >
          <Menu className="h-5 w-5 text-foreground" />
        </button>

        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Hermanos en Cristo Bello" className="h-8 w-8 rounded-lg object-contain" />
          <span className="font-display text-base text-foreground">Biblioteca</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-body font-semibold text-sm hover:bg-primary/20 transition-colors"
          >
            {initials}
          </button>

          <AnimatePresence>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-11 z-20 w-48 rounded-xl border border-border bg-card shadow-elevated"
                >
                  <div className="p-3 border-b border-border">
                    <p className="font-body text-sm font-semibold text-foreground truncate">{user?.name}</p>
                    <p className="font-body text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <div className="p-1">
                    <button
                      onClick={() => { setMenuOpen(false); navigate(ROUTES.USER_PROFILE); }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-body text-sm text-foreground hover:bg-secondary transition-colors"
                    >
                      <User className="h-4 w-4" /> Mi Perfil
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-body text-sm text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /> Cerrar sesión
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
