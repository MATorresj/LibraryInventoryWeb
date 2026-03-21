import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Loader2, BookOpen, CheckCircle } from 'lucide-react';
import { getAllBooks } from '@services/firebase/books.service';
import { sendOverdueReminderEmail } from '@services/email/emailService';
import { calculateDaysUntilDue, getUrgencyLevel, getLoanStatusMessage } from '@models/Loan';
import { useNotification } from '@contexts/NotificationContext';
import LoadingSpinner from '@components/common/LoadingSpinner';
import EmptyState from '@components/common/EmptyState';
import { formatTimestamp } from '@utils/formatters';
import type { Book } from '@models/Book';
import type { Loan } from '@models/Loan';
import { cn } from '@/lib/utils';

const OverdueBooksPage = () => {
  const { showNotification } = useNotification();
  const [overdueLoans, setOverdueLoans] = useState<(Loan & { book: Book })[]>([]);
  const [loading, setLoading] = useState(true);
  const [sendingEmail, setSendingEmail] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const books = await getAllBooks();
        const loans: (Loan & { book: Book })[] = [];

        books.forEach((book) => {
          if (!book.assignedTo || !book.loanExpirationDates) return;
          book.assignedTo.forEach((userId, i) => {
            const expDate = book.loanExpirationDates![i];
            if (!expDate) return;
            const days = calculateDaysUntilDue(expDate);
            if (days <= 5) {
              loans.push({
                bookId: book.id,
                bookTitle: book.title,
                bookAuthor: book.author,
                bookImageUrl: book.imageUrl,
                userId,
                userName: book.assignedWithNames?.[i] || 'Usuario',
                userEmail: book.assignedToEmails?.[i] || '',
                assignedDate: book.assignedDates![i],
                expirationDate: expDate,
                daysUntilDue: days,
                isOverdue: days < 0,
                urgencyLevel: getUrgencyLevel(days),
                book,
              });
            }
          });
        });

        loans.sort((a, b) => a.daysUntilDue - b.daysUntilDue);
        setOverdueLoans(loans);
      } catch (error) {
        console.error('Error loading overdue books:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSendReminder = async (loan: Loan) => {
    const key = `${loan.bookId}-${loan.userId}`;
    setSendingEmail(key);
    try {
      await sendOverdueReminderEmail({
        userEmail: loan.userEmail,
        userName: loan.userName,
        bookTitle: loan.bookTitle,
        bookAuthor: loan.bookAuthor,
        expirationDate: formatTimestamp(loan.expirationDate),
        daysOverdue: getLoanStatusMessage(loan.daysUntilDue),
      });
      showNotification('Recordatorio enviado', 'success');
    } catch {
      showNotification('Error al enviar recordatorio', 'error');
    } finally {
      setSendingEmail(null);
    }
  };

  if (loading) return <LoadingSpinner message="Cargando préstamos..." />;

  return (
    <div className="space-y-6 max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl lg:text-4xl text-foreground">Libros Vencidos</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">
          {overdueLoans.length} préstamo{overdueLoans.length !== 1 ? 's' : ''} requiere{overdueLoans.length !== 1 ? 'n' : ''} atención
        </p>
      </motion.div>

      {overdueLoans.length === 0 ? (
        <EmptyState
          title="Todos al día"
          description="No hay préstamos vencidos ni próximos a vencer"
          icon={<CheckCircle className="h-7 w-7 text-success" />}
        />
      ) : (
        <div className="space-y-3">
          {overdueLoans.map((loan, i) => {
            const key = `${loan.bookId}-${loan.userId}`;
            const isOverdue = loan.daysUntilDue < 0;
            const isCritical = loan.daysUntilDue <= -7;

            return (
              <motion.div
                key={`${loan.bookId}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  'rounded-xl border bg-card shadow-card overflow-hidden transition-all',
                  isCritical
                    ? 'border-destructive/30'
                    : isOverdue
                    ? 'border-destructive/20'
                    : 'border-primary/20'
                )}
              >
                {/* Accent bar top */}
                <div className={cn(
                  'h-1 w-full',
                  isCritical ? 'bg-destructive' : isOverdue ? 'bg-destructive/60' : 'bg-primary'
                )} />

                <div className="flex gap-3 p-4">
                  {/* Book cover */}
                  <div className="shrink-0 w-20 self-stretch min-h-[8rem] rounded-lg overflow-hidden bg-muted">
                    {loan.bookImageUrl ? (
                      <img src={loan.bookImageUrl} alt={loan.bookTitle} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center gradient-card-blue">
                        <BookOpen className="h-6 w-6 text-brand-blue/40" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm font-bold text-foreground line-clamp-2 leading-snug">{loan.bookTitle}</p>
                    <p className="font-body text-xs text-muted-foreground mt-0.5">{loan.bookAuthor}</p>

                    {/* Urgency badge */}
                    <span className={cn(
                      'inline-block mt-2 rounded-lg px-2.5 py-1 font-body text-xs font-semibold border',
                      isCritical
                        ? 'bg-destructive/15 text-destructive border-destructive/30'
                        : isOverdue
                        ? 'bg-destructive/10 text-destructive/90 border-destructive/20'
                        : 'bg-primary/10 text-primary border-primary/20'
                    )}>
                      {getLoanStatusMessage(loan.daysUntilDue)}
                    </span>

                    {/* User info */}
                    <div className="mt-2 space-y-0.5">
                      <p className="font-body text-xs font-semibold text-foreground">{loan.userName}</p>
                      <p className="font-body text-xs text-muted-foreground truncate">{loan.userEmail}</p>
                      <p className="font-body text-xs text-muted-foreground">
                        Vence: <span className="font-medium text-foreground/70">{formatTimestamp(loan.expirationDate)}</span>
                      </p>
                    </div>
                  </div>

                  {/* Email button */}
                  <button
                    onClick={() => handleSendReminder(loan)}
                    disabled={sendingEmail === key}
                    className={cn(
                      'flex shrink-0 self-start h-9 w-9 items-center justify-center rounded-xl transition-colors mt-0.5',
                      isOverdue
                        ? 'bg-destructive/10 text-destructive hover:bg-destructive/20'
                        : 'bg-primary/10 text-primary hover:bg-primary/20'
                    )}
                    title="Enviar recordatorio por email"
                  >
                    {sendingEmail === key
                      ? <Loader2 className="h-4 w-4 animate-spin" />
                      : <Mail className="h-4 w-4" />
                    }
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OverdueBooksPage;
