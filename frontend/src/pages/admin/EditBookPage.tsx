import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { ArrowLeft, UserPlus, UserMinus, Save, Upload, X, Loader2, BookOpen } from 'lucide-react';
import { getBookById, updateBook, assignBookToUser, unassignBookFromUser } from '@services/firebase/books.service';
import { getAllUsers } from '@services/firebase/users.service';
import { uploadBookImage } from '@services/firebase/storage.service';
import { useNotification } from '@contexts/NotificationContext';
import LoadingSpinner from '@components/common/LoadingSpinner';
import ConfirmDialog from '@components/common/ConfirmDialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@components/ui/dialog';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Textarea } from '@components/ui/textarea';
import { bookSchema, BookFormData } from '@utils/validators';
import { BOOK_CATEGORIES, ROUTES, TIME_CONFIG } from '@utils/constants';
import { formatTimestamp } from '@utils/formatters';
import { calculateDaysUntilDue, getLoanStatusMessage } from '@models/Loan';
import { sendBookAssignmentEmails } from '@services/email/emailService';
import { useAuth } from '@contexts/AuthContext';
import type { Book } from '@models/Book';
import type { User } from '@models/User';
import { cn } from '@/lib/utils';

const EditBookPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { user: authUser } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [unassignIndex, setUnassignIndex] = useState<number | null>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [loanDays, setLoanDays] = useState<number>(TIME_CONFIG.DEFAULT_LOAN_DAYS);
  const [assigning, setAssigning] = useState(false);

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
  });

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const data = await getBookById(id);
        if (!data) {
          showNotification('Libro no encontrado', 'error');
          navigate(ROUTES.ADMIN_BOOKS);
          return;
        }
        setBook(data);
        reset({ title: data.title, author: data.author, isbn: data.isbn, description: data.description, categories: data.categories, quantity: data.quantity });
        if (data.imageUrl) setImagePreview(data.imageUrl);
      } catch {
        showNotification('Error al cargar el libro', 'error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const onSubmit = async (data: BookFormData) => {
    if (!id) return;
    setSaving(true);
    try {
      let imageUrl = book?.imageUrl;
      if (imageFile) imageUrl = await uploadBookImage(imageFile, id);
      await updateBook(id, { ...data, imageUrl });
      showNotification('Libro actualizado', 'success');
      navigate(ROUTES.ADMIN_BOOKS);
    } catch {
      showNotification('Error al actualizar', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUnassign = async () => {
    if (!id || unassignIndex === null) return;
    try {
      await unassignBookFromUser(id, unassignIndex);
      const updated = await getBookById(id);
      if (updated) setBook(updated);
      showNotification('Libro devuelto', 'success');
    } catch {
      showNotification('Error al desasignar', 'error');
    }
    setUnassignIndex(null);
  };

  const handleAssign = async () => {
    if (!id || !selectedUserId) return;
    setAssigning(true);
    try {
      const user = users.find((u) => u.uid === selectedUserId);
      if (!user) return;
      await assignBookToUser(id, user.uid, user.name, user.email, loanDays);
      const updated = await getBookById(id);
      if (updated) setBook(updated);
      try {
        await sendBookAssignmentEmails({
          adminEmail: authUser?.email || '',
          adminName: authUser?.name || '',
          userEmail: user.email,
          userName: user.name,
          bookTitle: book?.title || '',
          bookAuthor: book?.author || '',
        });
      } catch {
        console.warn('No se pudieron enviar los emails');
      }
      showNotification('Libro asignado', 'success');
      setAssignDialogOpen(false);
      setSelectedUserId('');
    } catch (err: any) {
      showNotification(err.message || 'Error al asignar', 'error');
    } finally {
      setAssigning(false);
    }
  };

  const openAssignDialog = async () => {
    try {
      const allUsers = await getAllUsers();
      setUsers(allUsers.filter((u) => u.role === 'usuario'));
      setAssignDialogOpen(true);
    } catch {
      showNotification('Error al cargar usuarios', 'error');
    }
  };

  if (loading) return <LoadingSpinner message="Cargando libro..." />;
  if (!book) return null;

  return (
    <div className="space-y-6 max-w-5xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
          <ArrowLeft className="h-4 w-4" /> Volver
        </button>
        <h1 className="font-display text-3xl lg:text-4xl text-foreground">Editar Libro</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">{book.title}</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          onSubmit={handleSubmit(onSubmit)}
          className="flex-[2] space-y-5 rounded-2xl border border-border/50 bg-card p-6 shadow-card"
        >
          {/* Cover upload */}
          <div className="space-y-2">
            <Label>Imagen de portada</Label>
            <div className="flex gap-4 items-start">
              {imagePreview && (
                <div className="relative shrink-0">
                  <img src={imagePreview} alt="Preview" className="h-32 w-24 rounded-xl object-cover" />
                  <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}
                    className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              <label className="flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-5 text-center hover:bg-muted/50 transition-colors">
                <Upload className="h-6 w-6 text-muted-foreground/50 mb-1" />
                <p className="font-body text-xs text-muted-foreground">Cambiar imagen</p>
                <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
                }} />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Título *</Label>
              <Input {...register('title')} />
              {errors.title && <p className="font-body text-xs text-destructive">{errors.title.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Autor *</Label>
              <Input {...register('author')} />
              {errors.author && <p className="font-body text-xs text-destructive">{errors.author.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>ISBN *</Label>
              <Input {...register('isbn')} />
              {errors.isbn && <p className="font-body text-xs text-destructive">{errors.isbn.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Cantidad *</Label>
              <Input type="number" min={0} {...register('quantity', { valueAsNumber: true })} />
              {errors.quantity && <p className="font-body text-xs text-destructive">{errors.quantity.message}</p>}
            </div>
          </div>

          <Controller
            name="categories"
            control={control}
            render={({ field }) => (
              <div className="space-y-2">
                <Label>Categorías</Label>
                <div className="flex flex-wrap gap-2">
                  {BOOK_CATEGORIES.map((cat) => {
                    const selected = field.value.includes(cat);
                    return (
                      <button key={cat} type="button"
                        onClick={() => field.onChange(selected ? field.value.filter((c: string) => c !== cat) : [...field.value, cat])}
                        className={cn('rounded-full px-3 py-1 font-body text-xs font-medium transition-colors',
                          selected ? 'gradient-brand text-white shadow-sm' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        )}>
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          />

          <div className="space-y-2">
            <Label>Descripción *</Label>
            <Textarea rows={4} {...register('description')} />
            {errors.description && <p className="font-body text-xs text-destructive">{errors.description.message}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving} className="gradient-brand text-white hover:opacity-90">
              <Save className="h-4 w-4" />
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancelar</Button>
          </div>
        </motion.form>

        {/* Loans panel */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1 rounded-2xl border border-border/50 bg-card shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-display text-lg text-foreground">Préstamos Activos</h3>
            <Button size="sm" onClick={openAssignDialog} disabled={book.quantity <= 0} className="gradient-brand text-white hover:opacity-90">
              <UserPlus className="h-3.5 w-3.5" /> Prestar
            </Button>
          </div>

          <div className="p-4 space-y-2">
            {(!book.assignedTo || book.assignedTo.length === 0) ? (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-card-blue">
                  <BookOpen className="h-5 w-5 text-brand-blue" />
                </div>
                <p className="font-body text-sm text-muted-foreground">Sin préstamos activos</p>
              </div>
            ) : (
              book.assignedTo.map((_, i) => {
                const days = book.loanExpirationDates?.[i] ? calculateDaysUntilDue(book.loanExpirationDates[i]) : 0;
                const isOverdue = days < 0;
                return (
                  <div key={i} className={cn(
                    'flex items-start gap-3 rounded-xl p-3',
                    isOverdue ? 'bg-destructive/5 border border-destructive/20' : 'bg-secondary/50 border border-border/50'
                  )}>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm font-semibold text-foreground">{book.assignedWithNames?.[i] || 'Usuario'}</p>
                      <p className="font-body text-xs text-muted-foreground">Desde: {formatTimestamp(book.assignedDates?.[i])}</p>
                      <p className={cn('font-body text-xs font-medium mt-0.5', isOverdue ? 'text-destructive' : 'text-success')}>
                        {getLoanStatusMessage(days)}
                      </p>
                    </div>
                    <button
                      onClick={() => setUnassignIndex(i)}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                    >
                      <UserMinus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>

      <ConfirmDialog
        open={unassignIndex !== null}
        title="Devolver libro"
        message={`¿Confirmas la devolución por parte de ${book.assignedWithNames?.[unassignIndex ?? 0]}?`}
        confirmText="Devolver"
        onConfirm={handleUnassign}
        onCancel={() => setUnassignIndex(null)}
      />

      <Dialog open={assignDialogOpen} onOpenChange={(o) => !o && setAssignDialogOpen(false)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Asignar Libro</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Usuario</Label>
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-border bg-input/60 px-4 font-body text-base md:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="">Seleccionar usuario...</option>
                {users.map((u) => <option key={u.uid} value={u.uid}>{u.name} ({u.email})</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label>Días de préstamo</Label>
              <Input type="number" min={1} max={90} value={loanDays} onChange={(e) => setLoanDays(Number(e.target.value))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignDialogOpen(false)}>Cancelar</Button>
            <Button
              onClick={handleAssign}
              disabled={!selectedUserId || assigning}
              className="gradient-brand text-white hover:opacity-90"
            >
              {assigning ? <><Loader2 className="h-4 w-4 animate-spin" /> Asignando...</> : 'Asignar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EditBookPage;
