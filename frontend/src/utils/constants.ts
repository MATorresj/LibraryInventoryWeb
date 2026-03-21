/**
 * 📚 Categorías de libros predefinidas
 * Exactamente las mismas 22 categorías de la aplicación móvil (strings.xml)
 */
export const BOOK_CATEGORIES = [
  'Biblia',
  'Liderazgo',
  'Jóvenes',
  'Mujeres',
  'Profecía bíblica',
  'Familia',
  'Matrimonio',
  'Finanzas',
  'Estudio bíblico',
  'Evangelismo',
  'Navidad',
  'Emaus',
  'Misiones',
  'Devocionales',
  'Curso vida',
  'Iglesia',
  'Vida cristiana',
  'Libros de la Biblia',
  'Enciclopedia',
  'Religiones',
  'Inglés',
  'Infantil',
] as const;

export type BookCategory = typeof BOOK_CATEGORIES[number];

/**
 * 🎨 Estados posibles de libros
 */
export const BOOK_STATUS = {
  DISPONIBLE: 'Disponible',
  NO_DISPONIBLE: 'No disponible',
} as const;

/**
 * 👥 Roles de usuario
 */
export const USER_ROLES = {
  ADMIN: 'admin',
  USUARIO: 'usuario',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

/**
 * 📄 Configuración de paginación
 */
export const PAGINATION = {
  BOOKS_PER_PAGE: 20,
  USERS_PER_PAGE: 15,
  LOANS_PER_PAGE: 10,
} as const;

/**
 * 📧 Configuración de emails
 */
export const EMAIL_CONFIG = {
  FROM_NAME: 'Sistema de Biblioteca',
  SUBJECT_PREFIX: '📚 Biblioteca - ',
} as const;

/**
 * ⏱️ Configuración de tiempo
 */
export const TIME_CONFIG = {
  DEFAULT_LOAN_DAYS: 14,          // Días de préstamo por defecto
  UPCOMING_WARNING_DAYS: 5,       // Días antes de vencer para alertar
  CRITICAL_OVERDUE_DAYS: 7,       // Días vencido para considerarse crítico
} as const;

/**
 * 🎨 Configuración de colores (Material Design 3)
 */
export const COLORS = {
  PRIMARY: '#5EC9FF',       // Cyan (igual que app Android)
  SECONDARY: '#2196F3',     // Azul
  ERROR: '#F44336',         // Rojo
  WARNING: '#FF9800',       // Naranja
  SUCCESS: '#4CAF50',       // Verde
  INFO: '#2196F3',          // Azul
} as const;

/**
 * 📱 Breakpoints responsive
 */
export const BREAKPOINTS = {
  XS: 0,
  SM: 600,
  MD: 900,
  LG: 1200,
  XL: 1536,
} as const;

/**
 * 🔍 Opciones de ordenamiento para libros
 */
export const BOOK_SORT_OPTIONS = [
  { value: 'title-asc', label: 'Título (A-Z)' },
  { value: 'title-desc', label: 'Título (Z-A)' },
  { value: 'author-asc', label: 'Autor (A-Z)' },
  { value: 'author-desc', label: 'Autor (Z-A)' },
  { value: 'date-desc', label: 'Más recientes' },
  { value: 'date-asc', label: 'Más antiguos' },
  { value: 'quantity-desc', label: 'Mayor cantidad' },
  { value: 'quantity-asc', label: 'Menor cantidad' },
] as const;

/**
 * 📋 Mensajes de la aplicación
 */
export const MESSAGES = {
  // Success
  SUCCESS: {
    BOOK_CREATED: 'Libro creado exitosamente',
    BOOK_UPDATED: 'Libro actualizado exitosamente',
    BOOK_DELETED: 'Libro eliminado exitosamente',
    LOAN_ASSIGNED: 'Libro asignado exitosamente',
    LOAN_RETURNED: 'Libro devuelto exitosamente',
    EMAIL_SENT: 'Email enviado exitosamente',
    LOGIN_SUCCESS: 'Inicio de sesión exitoso',
    LOGOUT_SUCCESS: 'Sesión cerrada exitosamente',
    REGISTER_SUCCESS: 'Cuenta creada exitosamente',
  },

  // Errors
  ERROR: {
    GENERIC: 'Ocurrió un error inesperado',
    NETWORK: 'Error de conexión. Verifica tu internet',
    UNAUTHORIZED: 'No tienes permisos para esta acción',
    NOT_FOUND: 'Recurso no encontrado',
    FIREBASE: 'Error al comunicarse con Firebase',
    VALIDATION: 'Por favor verifica los datos ingresados',
    LOGIN_FAILED: 'Email o contraseña incorrectos',
    EMAIL_IN_USE: 'Este email ya está registrado',
    WEAK_PASSWORD: 'La contraseña debe tener al menos 6 caracteres',
  },

  // Confirmations
  CONFIRM: {
    DELETE_BOOK: '¿Estás seguro de eliminar este libro?',
    DELETE_USER: '¿Estás seguro de eliminar este usuario?',
    RETURN_BOOK: '¿Confirmas la devolución de este libro?',
    LOGOUT: '¿Deseas cerrar sesión?',
  },
} as const;

/**
 * 🔗 Rutas de la aplicación
 */
export const ROUTES = {
  // Public
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',

  // Admin
  ADMIN_DASHBOARD: '/admin',
  ADMIN_BOOKS: '/admin/books',
  ADMIN_CREATE_BOOK: '/admin/books/create',
  ADMIN_EDIT_BOOK: '/admin/books/:id/edit',
  ADMIN_OVERDUE: '/admin/overdue',
  ADMIN_USERS: '/admin/users',

  // User
  USER_DASHBOARD: '/dashboard',
  USER_CATALOG: '/catalog',
  USER_BOOK_DETAIL: '/books/:id',
  USER_MY_BOOKS: '/my-books',
  USER_PROFILE: '/profile',
} as const;

/**
 * 🔑 Keys de localStorage
 */
export const STORAGE_KEYS = {
  USER: 'library_user',
  TOKEN: 'library_token',
  THEME: 'library_theme',
} as const;
