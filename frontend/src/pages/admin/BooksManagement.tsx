import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, LayoutGrid, List, Pencil, Trash2, BookOpen, ChevronDown } from 'lucide-react';
import { getAllBooks, deleteBook } from '@services/firebase/books.service';
import { useNotification } from '@contexts/NotificationContext';
import LoadingSpinner from '@components/common/LoadingSpinner';
import EmptyState from '@components/common/EmptyState';
import ConfirmDialog from '@components/common/ConfirmDialog';
import SearchBar from '@components/common/SearchBar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from '@components/ui/dropdown-menu';
import { ROUTES, BOOK_CATEGORIES } from '@utils/constants';
import { normalizeForSearch } from '@utils/formatters';
import type { Book } from '@models/Book';
import { cn } from '@/lib/utils';

const BooksManagement = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [deleteTarget, setDeleteTarget] = useState<Book | null>(null);

  const topCategories = BOOK_CATEGORIES.slice(0, 5);
  const moreCategories = BOOK_CATEGORIES.slice(5);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await getAllBooks();
      setBooks(data);
    } catch {
      showNotification('Error al cargar libros', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBooks(); }, []);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filtered = useMemo(() => {
    let result = books;
    if (search) {
      const normalized = normalizeForSearch(search);
      result = result.filter(
        (b) =>
          normalizeForSearch(b.title).includes(normalized) ||
          normalizeForSearch(b.author).includes(normalized) ||
          normalizeForSearch(b.isbn).includes(normalized)
      );
    }
    if (selectedCategories.length > 0) {
      result = result.filter((b) =>
        b.categories.some((c) => selectedCategories.includes(c))
      );
    }
    return result;
  }, [books, search, selectedCategories]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteBook(deleteTarget.id);
      setBooks((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      showNotification('Libro eliminado', 'success');
    } catch {
      showNotification('Error al eliminar', 'error');
    }
    setDeleteTarget(null);
  };

  if (loading) return <LoadingSpinner message="Cargando libros..." />;

  return (
    <div className="max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl lg:text-4xl text-foreground">Gestión de Libros</h1>
          <p className="mt-1 font-body text-sm text-muted-foreground">{books.length} libros en el sistema</p>
        </motion.div>
        <button
          onClick={() => navigate(ROUTES.ADMIN_CREATE_BOOK)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-body text-sm font-semibold text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all self-start"
        >
          <Plus className="h-4 w-4" />
          Agregar libro
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {/* Search */}
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por título, autor o ISBN..."
        />

        {/* Category pills + view toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {topCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`rounded-full px-4 py-2 font-body text-xs font-medium transition-colors ${
                  selectedCategories.includes(cat)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {cat}
              </button>
            ))}
            {moreCategories.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-body text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80">
                    Más
                    <ChevronDown className="h-3 w-3" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 max-h-64 overflow-y-auto">
                  {moreCategories.map((cat) => (
                    <DropdownMenuCheckboxItem
                      key={cat}
                      checked={selectedCategories.includes(cat)}
                      onCheckedChange={() => toggleCategory(cat)}
                    >
                      {cat}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {selectedCategories.length > 0 && (
              <button
                onClick={() => setSelectedCategories([])}
                className="font-body text-xs text-primary hover:underline"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`rounded-md p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-card shadow-sm' : ''}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`rounded-md p-1.5 transition-colors ${viewMode === 'list' ? 'bg-card shadow-sm' : ''}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Books */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No se encontraron libros"
          description="Intenta cambiar los filtros o agrega un nuevo libro"
          icon={<BookOpen className="h-7 w-7 text-brand-blue" />}
        />
      ) : viewMode === 'grid' ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="group relative"
            >
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card hover:shadow-hover transition-all">
                <div className="relative aspect-[2/3] overflow-hidden bg-muted">
                  {book.imageUrl ? (
                    <img src={book.imageUrl} alt={book.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center gradient-card-blue">
                      <BookOpen className="h-10 w-10 text-brand-blue/40" />
                    </div>
                  )}
                  <div className="absolute bottom-2 left-2">
                    <span className={cn(
                      'rounded-full px-2.5 py-1 font-body text-[10px] font-semibold backdrop-blur-md',
                      book.status === 'Disponible'
                        ? 'bg-success/90 text-white'
                        : 'bg-destructive/90 text-white'
                    )}>
                      {book.status === 'Disponible' ? 'Disponible' : 'Prestado'}
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-display text-base leading-snug text-foreground line-clamp-2">{book.title}</h3>
                  <p className="mt-0.5 font-body text-xs text-muted-foreground">{book.author}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => navigate(`/admin/books/${book.id}/edit`)}
                      className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-primary hover:underline"
                    >
                      <Pencil className="h-3 w-3" />
                      Editar
                    </button>
                    <button
                      onClick={() => setDeleteTarget(book)}
                      className="ml-auto inline-flex items-center font-body text-xs text-destructive hover:underline"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-8 space-y-2">
          {filtered.map((book, i) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-hover transition-all">
                {book.imageUrl ? (
                  <img src={book.imageUrl} alt={book.title} className="h-16 w-11 rounded-lg object-cover flex-shrink-0" />
                ) : (
                  <div className="h-16 w-11 rounded-lg flex-shrink-0 flex items-center justify-center gradient-card-blue">
                    <BookOpen className="h-5 w-5 text-brand-blue/40" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-base text-foreground line-clamp-1">{book.title}</h3>
                  <p className="font-body text-xs text-muted-foreground">{book.author} · {book.categories[0] || ''}</p>
                </div>
                <span className={cn(
                  'hidden sm:inline rounded-full px-3 py-1 text-xs font-semibold font-body',
                  book.status === 'Disponible'
                    ? 'bg-success/10 text-success'
                    : 'bg-destructive/10 text-destructive'
                )}>
                  {book.status === 'Disponible' ? 'Disponible' : 'Prestado'}
                </span>
                <span className="font-body text-xs text-muted-foreground hidden md:inline">
                  {book.quantity - (book.assignedTo?.length || 0)}/{book.quantity}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => navigate(`/admin/books/${book.id}/edit`)}
                    className="flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-2 font-body text-xs font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  >
                    <Pencil className="h-3 w-3" />
                    Editar
                  </button>
                  <button
                    onClick={() => setDeleteTarget(book)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 hover:bg-destructive/20 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Eliminar libro"
        message={`¿Estás seguro de eliminar "${deleteTarget?.title}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        severity="error"
      />
    </div>
  );
};

export default BooksManagement;
