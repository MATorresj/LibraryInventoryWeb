import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, User, Hash } from 'lucide-react';
import { getBookById } from '@services/firebase/books.service';
import LoadingSpinner from '@components/common/LoadingSpinner';
import { Badge } from '@components/ui/badge';
import { formatTimestamp } from '@utils/formatters';
import type { Book } from '@models/Book';
import { cn } from '@/lib/utils';

const BookDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const data = await getBookById(id);
        setBook(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <LoadingSpinner message="Cargando libro..." />;
  if (!book) return (
    <div className="flex flex-col items-center justify-center py-20">
      <p className="font-display text-xl text-foreground">Libro no encontrado</p>
    </div>
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al catálogo
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex flex-col md:flex-row gap-6 rounded-2xl border border-border/50 bg-card shadow-card overflow-hidden"
      >
        {/* Cover */}
        <div className="shrink-0 w-full md:w-48 lg:w-56">
          {book.imageUrl ? (
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-full md:h-full object-cover aspect-[2/3] md:aspect-auto"
            />
          ) : (
            <div className={cn(
              'flex items-center justify-center w-full aspect-[2/3] md:h-full gradient-card-blue'
            )}>
              <BookOpen className="h-16 w-16 text-brand-blue/40" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 p-6 space-y-4">
          {/* Status */}
          <Badge variant={book.status === 'Disponible' ? 'success' : 'destructive'}>
            {book.status}
          </Badge>

          <div>
            <h1 className="font-display text-3xl lg:text-4xl text-foreground">{book.title}</h1>
            <div className="flex items-center gap-2 mt-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <p className="font-body text-base text-muted-foreground">{book.author}</p>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-3 font-body text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Hash className="h-4 w-4" />
              <span>{book.isbn}</span>
            </div>
            <div className="text-muted-foreground">
              {book.quantity} ejemplar{book.quantity !== 1 ? 'es' : ''} disponible{book.quantity !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Categories */}
          {book.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {book.categories.map((cat) => (
                <Badge key={cat} variant="secondary">{cat}</Badge>
              ))}
            </div>
          )}

          <div className="border-t border-border pt-4">
            <p className="font-body text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">
              {book.description}
            </p>
          </div>

          {book.createdDate && (
            <p className="font-body text-xs text-muted-foreground">
              Agregado: {formatTimestamp(book.createdDate)}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default BookDetailPage;
