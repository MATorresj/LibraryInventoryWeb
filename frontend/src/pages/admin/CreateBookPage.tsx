import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, Save, X } from 'lucide-react';
import { createBook } from '@services/firebase/books.service';
import { uploadBookImage } from '@services/firebase/storage.service';
import { useNotification } from '@contexts/NotificationContext';
import { bookSchema, BookFormData } from '@utils/validators';
import { BOOK_CATEGORIES, ROUTES } from '@utils/constants';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Textarea } from '@components/ui/textarea';
import { cn } from '@/lib/utils';

const CreateBookPage = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { register, handleSubmit, control, formState: { errors } } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: { categories: [], quantity: 1 },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: BookFormData) => {
    setLoading(true);
    try {
      const bookId = await createBook({
        title: data.title,
        author: data.author,
        isbn: data.isbn,
        description: data.description,
        categories: data.categories,
        quantity: data.quantity,
      });
      if (imageFile) {
        const imageUrl = await uploadBookImage(imageFile, bookId);
        const { updateBook } = await import('@services/firebase/books.service');
        await updateBook(bookId, { imageUrl });
      }
      showNotification('Libro creado exitosamente', 'success');
      navigate(ROUTES.ADMIN_BOOKS);
    } catch {
      showNotification('Error al crear el libro', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a gestión
      </button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl text-foreground">Agregar libro</h1>
        <p className="mt-1 font-body text-sm text-muted-foreground">Completa la información del nuevo libro</p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-8 space-y-5"
      >
        {/* Image upload */}
        <div className="space-y-2">
          <Label>Imagen de portada</Label>
          <div className="flex gap-4 items-start">
            {imagePreview ? (
              <div className="relative shrink-0">
                <img src={imagePreview} alt="Preview" className="h-32 w-24 rounded-xl object-cover" />
                <button
                  type="button"
                  onClick={() => { setImageFile(null); setImagePreview(null); }}
                  className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ) : null}
            <label className={cn(
              'flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 text-center hover:bg-muted/50 transition-colors',
              imagePreview && 'py-5'
            )}>
              <Upload className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="font-body text-sm text-muted-foreground">
                {imagePreview ? 'Cambiar imagen' : 'Arrastra o haz clic para subir la portada'}
              </p>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>
          </div>
        </div>

        {/* Title + Author */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título *</Label>
            <Input id="title" placeholder="El nombre del libro" {...register('title')} />
            {errors.title && <p className="font-body text-xs text-destructive">{errors.title.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="author">Autor *</Label>
            <Input id="author" placeholder="Nombre del autor" {...register('author')} />
            {errors.author && <p className="font-body text-xs text-destructive">{errors.author.message}</p>}
          </div>
        </div>

        {/* ISBN + Quantity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="isbn">ISBN *</Label>
            <Input id="isbn" placeholder="Ej: 978-3-16-148410-0" {...register('isbn')} />
            {errors.isbn && <p className="font-body text-xs text-destructive">{errors.isbn.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Cantidad *</Label>
            <Input id="quantity" type="number" min={1} placeholder="1" {...register('quantity', { valueAsNumber: true })} />
            {errors.quantity && <p className="font-body text-xs text-destructive">{errors.quantity.message}</p>}
          </div>
        </div>

        {/* Categories */}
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
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        field.onChange(
                          selected ? field.value.filter((c: string) => c !== cat) : [...field.value, cat]
                        );
                      }}
                      className={cn(
                        'rounded-full px-3 py-1 font-body text-xs font-medium transition-colors',
                        selected
                          ? 'gradient-brand text-white shadow-sm'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              {errors.categories && <p className="font-body text-xs text-destructive">{errors.categories.message as string}</p>}
            </div>
          )}
        />

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Descripción *</Label>
          <Textarea id="description" rows={4} placeholder="Sinopsis o descripción del libro..." {...register('description')} />
          {errors.description && <p className="font-body text-xs text-destructive">{errors.description.message}</p>}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-body text-sm font-semibold text-primary-foreground hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {loading ? 'Guardando...' : 'Guardar libro'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-transparent px-6 py-3 font-body text-sm font-medium text-foreground hover:bg-secondary transition-all"
          >
            Cancelar
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default CreateBookPage;
