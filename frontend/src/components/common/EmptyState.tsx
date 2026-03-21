import { Inbox } from 'lucide-react';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

const EmptyState = ({ title, description, icon }: EmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 gap-3"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-card-blue">
        {icon || <Inbox className="h-7 w-7 text-brand-blue" />}
      </div>
      <p className="font-display text-xl text-foreground">{title}</p>
      {description && (
        <p className="font-body text-sm text-muted-foreground text-center max-w-xs">{description}</p>
      )}
    </motion.div>
  );
};

export default EmptyState;
