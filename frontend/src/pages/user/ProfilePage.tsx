import { motion } from 'framer-motion';
import { User, Mail, Shield } from 'lucide-react';
import { useAuth } from '@contexts/AuthContext';
import { Badge } from '@components/ui/badge';

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) return null;

  const initials = user.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="space-y-6 max-w-lg">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl lg:text-4xl text-foreground">Mi Perfil</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">Tu información de cuenta</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-2xl border border-border/50 bg-card shadow-card overflow-hidden"
      >
        {/* Header gradient */}
        <div className="h-24 gradient-brand relative">
          <div className="absolute -bottom-10 left-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-card bg-primary/10 text-primary font-display text-2xl shadow-elevated">
              {initials}
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="pt-14 px-6 pb-6 space-y-4">
          <div>
            <h2 className="font-display text-xl text-foreground">{user.name}</h2>
            <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="mt-1">
              {user.role === 'admin' ? 'Administrador' : 'Usuario'}
            </Badge>
          </div>

          <div className="space-y-3 pt-2 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
                <Mail className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="font-body text-xs text-muted-foreground">Email</p>
                <p className="font-body text-sm text-foreground">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
                <Shield className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="font-body text-xs text-muted-foreground">Rol</p>
                <p className="font-body text-sm text-foreground capitalize">
                  {user.role === 'admin' ? 'Administrador' : 'Usuario'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="font-body text-xs text-muted-foreground">ID de usuario</p>
                <p className="font-body text-xs text-muted-foreground font-mono truncate">{user.uid}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
