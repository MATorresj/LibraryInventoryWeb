import { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({ value, onChange, placeholder = 'Buscar por título, autor o categoría...' }: SearchBarProps) => {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      className={`relative flex items-center rounded-xl bg-input/60 border transition-all duration-300 ${
        focused ? 'border-primary ring-4 ring-primary/10' : 'border-border'
      }`}
      animate={{ scale: focused ? 1.01 : 1 }}
      transition={{ type: 'spring', duration: 0.3, bounce: 0.1 }}
    >
      <Search className="absolute left-4 h-5 w-5 text-muted-foreground" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="w-full bg-transparent py-4 pl-12 pr-4 font-body text-base md:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
    </motion.div>
  );
};

export default SearchBar;
