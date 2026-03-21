import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, BookOpen, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '@contexts/AuthContext';
import { forgotPasswordSchema, ForgotPasswordFormData } from '@utils/validators';
import { ROUTES } from '@utils/constants';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';

const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setLoading(true);
    setError('');
    try {
      await forgotPassword(data.email);
      setSent(true);
    } catch {
      setError('Error al enviar el email de recuperación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-brand mb-4">
            <BookOpen className="h-7 w-7 text-white" />
          </div>
          <h2 className="font-display text-3xl text-foreground mb-1">Recuperar Contraseña</h2>
          <p className="font-body text-sm text-muted-foreground text-center">
            Ingresa tu email y te enviaremos un enlace para restablecer tu contraseña
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3">
            <p className="font-body text-sm text-destructive">{error}</p>
          </div>
        )}

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-border bg-card p-6 text-center shadow-card"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-card-teal mx-auto mb-4">
              <CheckCircle className="h-7 w-7 text-success" />
            </div>
            <h3 className="font-display text-xl text-foreground mb-2">Email enviado</h3>
            <p className="font-body text-sm text-muted-foreground">
              Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  className="pl-10"
                  autoComplete="email"
                  {...register('email')}
                />
              </div>
              {errors.email && <p className="font-body text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <Button type="submit" className="w-full h-11 gradient-brand text-white hover:opacity-90" disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar enlace'}
            </Button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link to={ROUTES.LOGIN} className="inline-flex items-center gap-1.5 font-body text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Volver al inicio de sesión
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
