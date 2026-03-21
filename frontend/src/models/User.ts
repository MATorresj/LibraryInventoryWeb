/**
 * 👤 Modelo de datos para usuarios
 * Exactamente igual al modelo User.kt de la aplicación móvil Android
 */
export interface User {
  /** UID único del usuario (generado por Firebase Auth) */
  uid: string;

  /** Nombre completo del usuario */
  name: string;

  /** Email del usuario */
  email: string;

  /** Rol del usuario: 'admin' | 'usuario' */
  role: 'admin' | 'usuario';
}

/**
 * 📝 Interface para crear un nuevo usuario
 */
export interface CreateUserInput {
  uid: string;
  name: string;
  email: string;
  role: 'admin' | 'usuario';
}

/**
 * ✏️ Interface para actualizar información de usuario
 */
export interface UpdateUserInput {
  name?: string;
  email?: string;
  role?: 'admin' | 'usuario';
}

/**
 * 🔐 Interface para datos de autenticación
 */
export interface AuthUser extends User {
  /** Token de autenticación */
  token?: string;
}
