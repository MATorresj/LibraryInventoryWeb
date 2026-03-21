import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, AlertTriangle, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { getAllBooks } from '@services/firebase/books.service';
import { getAllUsers } from '@services/firebase/users.service';
import { calculateDaysUntilDue } from '@models/Loan';
import { useAuth } from '@contexts/AuthContext';
import { ROUTES } from '@utils/constants';
import LoadingSpinner from '@components/common/LoadingSpinner';
import type { Book } from '@models/Book';
import { cn } from '@/lib/utils';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [booksData, usersData] = await Promise.all([getAllBooks(), getAllUsers()]);
        setBooks(booksData);
        setUserCount(usersData.length);
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <LoadingSpinner message="Cargando dashboard..." />;

  const totalBooks = books.length;
  const availableBooks = books.filter((b) => b.status === 'Disponible').length;
  const overdueCount = books.reduce((count, book) => {
    if (!book.loanExpirationDates) return count;
    return count + book.loanExpirationDates.filter((d) => calculateDaysUntilDue(d) < 0).length;
  }, 0);

  const stats = [
    {
      title: 'Total de libros',
      value: totalBooks,
      icon: BookOpen,
      gradient: 'gradient-card-blue',
      iconColor: 'text-brand-blue',
      path: ROUTES.ADMIN_BOOKS,
      link: 'Ver catálogo',
    },
    {
      title: 'Disponibles',
      value: availableBooks,
      icon: CheckCircle,
      gradient: 'gradient-card-teal',
      iconColor: 'text-success',
      path: ROUTES.ADMIN_BOOKS,
      link: 'Ver disponibles',
    },
    {
      title: 'Préstamos vencidos',
      value: overdueCount,
      icon: AlertTriangle,
      gradient: overdueCount > 0 ? 'gradient-card-warm' : 'bg-muted/50',
      iconColor: overdueCount > 0 ? 'text-brand-warm' : 'text-muted-foreground',
      path: ROUTES.ADMIN_OVERDUE,
      link: 'Ver vencidos',
    },
    {
      title: 'Usuarios registrados',
      value: userCount,
      icon: Users,
      gradient: 'gradient-card-purple',
      iconColor: 'text-brand-purple',
      path: ROUTES.ADMIN_USERS,
      link: 'Ver usuarios',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl gradient-brand p-6 lg:p-8 mb-8"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15),_transparent_70%)]" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-3xl lg:text-4xl text-white">Dashboard</h1>
            <p className="font-body text-sm text-white/75">Hola, {user?.name?.split(' ')[0]} — resumen general de la biblioteca</p>
          </div>
        </div>
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -right-4 -bottom-10 h-28 w-28 rounded-full bg-white/5" />
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                'w-full rounded-2xl p-5 shadow-card hover:shadow-hover transition-all text-left gradient-border',
                stat.gradient
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl bg-background/60 backdrop-blur-sm', stat.iconColor)}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="font-display text-3xl text-foreground">{stat.value}</p>
              </div>
              <p className="font-body text-sm font-medium text-muted-foreground">{stat.title}</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="font-body text-xs text-primary">{stat.link}</span>
                <ArrowRight className="h-3 w-3 text-primary" />
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
