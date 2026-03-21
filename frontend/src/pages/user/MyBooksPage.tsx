import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, AlertTriangle } from 'lucide-react';
import { getAllBooks } from '@services/firebase/books.service';
import { calculateDaysUntilDue, getLoanStatusMessage } from '@models/Loan';
import { useAuth } from '@contexts/AuthContext';
import LoadingSpinner from '@components/common/LoadingSpinner';
import EmptyState from '@components/common/EmptyState';
import { formatTimestamp } from '@utils/formatters';
import type { Book } from '@models/Book';
import { cn } from '@/lib/utils';

interface MyLoan {
  book: Book;
  index: number;
  daysUntilDue: number;
}

const MyBooksPage = () => {
  const { user } = useAuth();
  const [loans, setLoans] = useState<MyLoan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const books = await getAllBooks();
        const myLoans: MyLoan[] = [];

        books.forEach((book) => {
          if (!book.assignedTo) return;
          book.assignedTo.forEach((uid, i) => {
            if (uid === user?.uid) {
              const days = book.loanExpirationDates?.[i]
                ? calculateDaysUntilDue(book.loanExpirationDates[i])
                : 0;
              myLoans.push({ book, index: i, daysUntilDue: days });
            }
          });
        });

        myLoans.sort((a, b) => a.daysUntilDue - b.daysUntilDue);
        setLoans(myLoans);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (loading) return <LoadingSpinner message="Cargando mis libros..." />;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl lg:text-4xl text-foreground">Mis Libros</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">
          {loans.length} libro{loans.length !== 1 ? 's' : ''} prestado{loans.length !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {loans.length === 0 ? (
        <EmptyState
          title="Sin libros prestados"
          description="Cuando te asignen un libro aparecerá aquí"
          icon={<BookOpen className="h-7 w-7 text-brand-blue" />}
        />
      ) : (
        <div className="space-y-3">
          {loans.map(({ book, index, daysUntilDue }, i) => {
            const isOverdue = daysUntilDue < 0;
            const isUrgent = daysUntilDue <= 2 && daysUntilDue >= 0;

            return (
              <motion.div
                key={`${book.id}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
              >
                <Link
                  to={`/books/${book.id}`}
                  className={cn(
                    'flex gap-4 rounded-2xl border p-4 bg-card shadow-card hover:shadow-hover transition-all',
                    isOverdue ? 'border-destructive/40' : 'border-border/50'
                  )}
                >
                  {/* Cover */}
                  <div className="shrink-0 w-16 h-24 rounded-xl overflow-hidden bg-muted">
                    {book.imageUrl ? (
                      <img src={book.imageUrl} alt={book.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center gradient-card-blue">
                        <BookOpen className="h-6 w-6 text-brand-blue/40" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg line-clamp-1 text-foreground">{book.title}</h3>
                    <p className="font-body text-sm text-muted-foreground">{book.author}</p>

                    <div className="mt-2 flex gap-3 font-body text-xs text-muted-foreground flex-wrap">
                      <span>Asignado: {formatTimestamp(book.assignedDates?.[index])}</span>
                      <span className={isOverdue ? 'text-destructive font-medium' : ''}>
                        Vence: {formatTimestamp(book.loanExpirationDates?.[index])}
                      </span>
                    </div>

                    <div className="mt-2">
                      <span className={cn(
                        'inline-flex items-center gap-1 rounded-full px-3 py-1 font-body text-xs font-semibold',
                        isOverdue
                          ? 'gradient-card-warm text-brand-warm'
                          : isUrgent
                          ? 'bg-orange-100 text-orange-700'
                          : 'gradient-card-teal text-success'
                      )}>
                        {isOverdue
                          ? <AlertTriangle className="h-3 w-3" />
                          : <CheckCircle className="h-3 w-3" />
                        }
                        {getLoanStatusMessage(daysUntilDue)}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBooksPage;
