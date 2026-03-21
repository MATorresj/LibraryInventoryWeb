import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Library, Bookmark, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { getAllBooks } from '@services/firebase/books.service';
import { calculateDaysUntilDue } from '@models/Loan';
import { useAuth } from '@contexts/AuthContext';
import { ROUTES } from '@utils/constants';
import LoadingSpinner from '@components/common/LoadingSpinner';
import type { Book } from '@models/Book';
import { cn } from '@/lib/utils';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAllBooks();
        setBooks(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner message="Cargando..." />;

  const myBooks = books.filter((b) => b.assignedTo?.includes(user?.uid || ''));
  const overdueCount = myBooks.reduce((count, book) => {
    if (!book.assignedTo || !book.loanExpirationDates) return count;
    const idx = book.assignedTo.indexOf(user?.uid || '');
    if (idx === -1 || !book.loanExpirationDates[idx]) return count;
    return calculateDaysUntilDue(book.loanExpirationDates[idx]) < 0 ? count + 1 : count;
  }, 0);

  const stats = [
    {
      title: 'Catálogo',
      value: books.length,
      subtitle: 'libros disponibles',
      icon: Library,
      gradient: 'gradient-card-blue',
      iconColor: 'text-brand-blue',
      path: ROUTES.USER_CATALOG,
    },
    {
      title: 'Mis Libros',
      value: myBooks.length,
      subtitle: 'prestados',
      icon: Bookmark,
      gradient: 'gradient-card-teal',
      iconColor: 'text-brand-teal',
      path: ROUTES.USER_MY_BOOKS,
    },
    {
      title: 'Vencidos',
      value: overdueCount,
      subtitle: 'por devolver',
      icon: AlertTriangle,
      gradient: overdueCount > 0 ? 'gradient-card-warm' : 'gradient-card-blue',
      iconColor: overdueCount > 0 ? 'text-brand-warm' : 'text-brand-blue',
      path: ROUTES.USER_MY_BOOKS,
    },
  ];

  const firstName = user?.name?.split(' ')[0] || user?.name || '';

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl gradient-brand p-6 text-white relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 opacity-80" />
            <span className="font-body text-sm opacity-80">Bienvenido</span>
          </div>
          <h1 className="font-display text-3xl lg:text-4xl mb-1">Hola, {firstName} 👋</h1>
          <p className="font-body text-sm opacity-80">Explora nuestro catálogo de libros</p>
        </div>
        <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
        <div className="absolute -bottom-6 right-20 h-16 w-16 rounded-full bg-white/10" />
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
          >
            <button
              onClick={() => navigate(stat.path)}
              className={cn(
                'w-full rounded-2xl border border-border/50 p-5 shadow-card hover:shadow-hover transition-all text-left',
                stat.gradient
              )}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl bg-background/60', stat.iconColor)}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="font-display text-4xl text-foreground">{stat.value}</p>
              </div>
              <p className="font-body text-sm font-medium text-foreground">{stat.title}</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="font-body text-xs text-muted-foreground">{stat.subtitle}</span>
                <ArrowRight className="h-3 w-3 text-primary ml-auto" />
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <button
          onClick={() => navigate(ROUTES.USER_CATALOG)}
          className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card p-5 shadow-card hover:shadow-hover transition-all text-left"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-card-blue text-brand-blue">
            <Library className="h-6 w-6" />
          </div>
          <div>
            <p className="font-body text-sm font-semibold text-foreground">Explorar Catálogo</p>
            <p className="font-body text-xs text-muted-foreground">Descubre nuevos libros</p>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
        </button>

        <button
          onClick={() => navigate(ROUTES.USER_MY_BOOKS)}
          className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card p-5 shadow-card hover:shadow-hover transition-all text-left"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-card-teal text-brand-teal">
            <Bookmark className="h-6 w-6" />
          </div>
          <div>
            <p className="font-body text-sm font-semibold text-foreground">Mis Libros</p>
            <p className="font-body text-xs text-muted-foreground">Ver préstamos activos</p>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
        </button>
      </motion.div>
    </div>
  );
};

export default UserDashboard;
