import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, User, Mail } from 'lucide-react';
import { getAllUsers } from '@services/firebase/users.service';
import LoadingSpinner from '@components/common/LoadingSpinner';
import EmptyState from '@components/common/EmptyState';
import SearchBar from '@components/common/SearchBar';
import type { User as AppUser } from '@models/User';

const UsersManagement = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (error) {
        console.error('Error loading users:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner message="Cargando usuarios..." />;

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl lg:text-4xl text-foreground">Gestión de Usuarios</h1>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          {users.length} usuario{users.length !== 1 ? 's' : ''} registrado{users.length !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {/* Search */}
      <div className="mt-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por nombre o correo..."
        />
      </div>

      {/* User list */}
      {filtered.length === 0 ? (
        <EmptyState title="Sin usuarios" description="No hay usuarios registrados aún" />
      ) : (
        <div className="mt-8 space-y-3">
          {filtered.map((user, i) => (
            <motion.div
              key={user.uid}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-hover transition-all">
                {/* Icon avatar */}
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                  {user.role === 'admin' ? (
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  ) : (
                    <User className="h-5 w-5 text-primary" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-body text-sm font-semibold text-foreground">{user.name}</h3>
                    <span className={`rounded-full px-2 py-0.5 font-body text-[10px] font-semibold ${
                      user.role === 'admin'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-secondary text-secondary-foreground'
                    }`}>
                      {user.role === 'admin' ? 'Admin' : 'Usuario'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Mail className="h-3 w-3 text-muted-foreground" />
                    <span className="font-body text-xs text-muted-foreground truncate">{user.email}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UsersManagement;
