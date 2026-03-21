import { LayoutDashboard, Library, Bookmark, AlertTriangle, Plus, User, LogOut, X, ShieldCheck, UserCog } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@contexts/AuthContext';
import { ROUTES } from '@utils/constants';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const adminItems = [
    { text: 'Dashboard', icon: LayoutDashboard, path: ROUTES.ADMIN_DASHBOARD },
    { text: 'Gestión de Libros', icon: Library, path: ROUTES.ADMIN_BOOKS },
    { text: 'Agregar Libro', icon: Plus, path: ROUTES.ADMIN_CREATE_BOOK },
    { text: 'Libros Vencidos', icon: AlertTriangle, path: ROUTES.ADMIN_OVERDUE },
    { text: 'Usuarios', icon: UserCog, path: ROUTES.ADMIN_USERS },
  ];

  const userItems = [
    { text: 'Inicio', icon: LayoutDashboard, path: ROUTES.USER_DASHBOARD },
    { text: 'Catálogo', icon: Library, path: ROUTES.USER_CATALOG },
    { text: 'Mis Libros', icon: Bookmark, path: ROUTES.USER_MY_BOOKS },
  ];

  const items = user?.role === 'admin' ? adminItems : userItems;

  const handleNav = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Hermanos en Cristo Bello" className="h-10 w-10 rounded-xl object-contain" />
          <div>
            <p className="font-display text-base text-foreground">Biblioteca</p>
            <p className="font-body text-xs text-muted-foreground">Iglesia HEC</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-secondary transition-colors lg:hidden"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      {/* Admin badge */}
      {user?.role === 'admin' && (
        <div className="mx-3 mb-2 flex items-center gap-2 rounded-xl gradient-card-blue px-3 py-2.5">
          <ShieldCheck className="h-4 w-4 text-brand-blue shrink-0" />
          <span className="font-body text-xs font-semibold text-brand-blue">Administrador</span>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 px-3 pb-4 space-y-0.5">
        {items.map((item) => {
          const isActive = location.pathname === item.path ||
            (item.path !== ROUTES.ADMIN_DASHBOARD && item.path !== ROUTES.USER_DASHBOARD && location.pathname.startsWith(item.path));
          return (
            <motion.button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={cn(
                'relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-body text-sm font-medium transition-all',
                isActive
                  ? 'gradient-card-blue text-primary shadow-sm glow-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
              whileHover={{ x: isActive ? 0 : 2 }}
              transition={{ duration: 0.15 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full gradient-brand"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <item.icon className="h-4 w-4 shrink-0" />
              {item.text}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-body font-semibold text-sm">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-body text-sm font-semibold text-foreground truncate">{user?.name}</p>
            <p className="font-body text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleNav(ROUTES.USER_PROFILE)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-secondary px-3 py-2 font-body text-xs font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
          >
            <User className="h-3.5 w-3.5" /> Perfil
          </button>
          <ThemeToggle />
          <button
            onClick={handleLogout}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-destructive/10 px-3 py-2 font-body text-xs font-medium text-destructive hover:bg-destructive/20 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" /> Salir
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar - always visible */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-border bg-card shadow-card lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 z-50 h-[100dvh] w-64 border-r border-border bg-card shadow-elevated lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
