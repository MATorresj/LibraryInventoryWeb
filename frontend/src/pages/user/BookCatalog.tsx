import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, BookOpen } from 'lucide-react';
import { getAllBooks } from '@services/firebase/books.service';
import LoadingSpinner from '@components/common/LoadingSpinner';
import EmptyState from '@components/common/EmptyState';
import { BOOK_CATEGORIES } from '@utils/constants';
import { normalizeForSearch } from '@utils/formatters';
import type { Book } from '@models/Book';
import { cn } from '@/lib/utils';

const BookCatalog = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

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

  const filtered = useMemo(() => {
    let result = books;
    if (search) {
      const normalized = normalizeForSearch(search);
      result = result.filter(
        (b) => normalizeForSearch(b.title).includes(normalized) || normalizeForSearch(b.author).includes(normalized)
      );
    }
    if (categoryFilter) result = result.filter((b) => b.categories.includes(categoryFilter));
    return result;
  }, [books, search, categoryFilter]);

  if (loading) return <LoadingSpinner message="Cargando catálogo..." />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl lg:text-4xl text-foreground">Catálogo</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">
          {filtered.length} libro{filtered.length !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar por título o autor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex h-11 w-full rounded-xl border border-border bg-input/60 pl-10 pr-4 font-body text-base md:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
        />
      </motion.div>

      {/* Category pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="flex flex-wrap gap-2"
      >
        <button
          onClick={() => setCategoryFilter('')}
          className={cn(
            'rounded-full px-4 py-2 font-body text-sm font-medium transition-colors',
            !categoryFilter
              ? 'gradient-brand text-white shadow-sm glow-primary'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          )}
        >
          Todos
        </button>
        {BOOK_CATEGORIES.slice(0, 8).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat === categoryFilter ? '' : cat)}
            className={cn(
              'rounded-full px-4 py-2 font-body text-sm font-medium transition-colors',
              categoryFilter === cat
                ? 'gradient-brand text-white shadow-sm glow-primary'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            )}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Books grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="Sin resultados"
          description="Intenta cambiar los filtros de búsqueda"
          icon={<Search className="h-7 w-7 text-brand-blue" />}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -4 }}
            >
              <button
                onClick={() => navigate(`/books/${book.id}`)}
                className="w-full overflow-hidden rounded-xl border border-border/50 bg-card shadow-card hover:shadow-hover transition-all text-left"
              >
                <div className="relative aspect-[2/3] bg-muted">
                  {book.imageUrl ? (
                    <img src={book.imageUrl} alt={book.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center gradient-card-blue">
                      <BookOpen className="h-10 w-10 text-brand-blue/40" />
                    </div>
                  )}
                  <div className="absolute bottom-2 left-2">
                    <span className={cn(
                      'rounded-full px-2 py-0.5 font-body text-[10px] font-semibold text-white',
                      book.status === 'Disponible' ? 'bg-success/90' : 'bg-destructive/90'
                    )}>
                      {book.status === 'Disponible' ? 'Disponible' : 'Prestado'}
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-display text-base leading-snug line-clamp-2 text-foreground">{book.title}</h3>
                  <p className="font-body text-xs text-muted-foreground mt-0.5 line-clamp-1">{book.author}</p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookCatalog;
