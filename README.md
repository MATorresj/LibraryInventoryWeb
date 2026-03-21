# 📚 LibraryInventoryWeb

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-10.7-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**Panel web de gestión para la Biblioteca de la Iglesia Hermanos en Cristo Bello**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/JhonnyXT/LibraryInventoryWeb/releases)
[![License](https://img.shields.io/badge/license-ISC-green.svg)](LICENSE)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-black.svg)](https://vercel.com)

</div>

---

## 🎯 **Descripción del Proyecto**

**LibraryInventoryWeb** es el panel de administración web para la gestión completa del inventario de la biblioteca de la Iglesia Hermanos en Cristo Bello. Comparte la misma base de datos Firebase con la aplicación móvil Android ([LibraryInventoryApp](https://github.com/JhonnyXT/LibraryInventoryApp)), permitiendo sincronización en tiempo real entre plataformas.

### 🏆 **Características Principales**

- **🔐 Autenticación dual**: Firebase Auth con email/contraseña + Google Sign-In
- **🎨 UI moderna y responsive**: Tailwind CSS + shadcn/ui + Framer Motion
- **🌙 Modo oscuro**: Tema claro/oscuro con persistencia automática
- **📚 Gestión completa de libros**: Crear, editar, eliminar, buscar y filtrar
- **📋 Sistema de préstamos**: Asignación con fechas de vencimiento configurables
- **⚠️ Control de vencidos**: Dashboard dedicado con alertas visuales
- **📧 Notificaciones por email**: Templates HTML responsive vía Brevo API
- **👥 Gestión de usuarios**: Vista completa con roles diferenciados
- **🔒 Seguridad por roles**: Admin y Usuario con accesos separados
- **🧪 Tests E2E**: Suite completa con Playwright

---

## 🏗️ **Arquitectura y Tecnologías**

### **Stack Tecnológico Principal**

| Categoría | Tecnología | Versión | Propósito |
|-----------|------------|---------|-----------|
| **Framework** | React | 18 | UI declarativa con hooks |
| **Lenguaje** | TypeScript | 5.3 | Tipado estático |
| **Build Tool** | Vite | 5 | Bundler ultra-rápido |
| **Estilos** | Tailwind CSS | 3 | Utility-first CSS |
| **Componentes** | shadcn/ui | Latest | Componentes accesibles (Radix UI) |
| **Animaciones** | Framer Motion | Latest | Animaciones fluidas |
| **Backend** | Firebase | 10.7 | Auth, Firestore, Storage |
| **Base de datos** | Cloud Firestore | Latest | NoSQL en la nube |
| **Emails** | Brevo | v3 | Notificaciones transaccionales |
| **Formularios** | react-hook-form + Zod | Latest | Validación robusta |
| **Routing** | React Router | v6 | Navegación SPA |
| **Tema** | next-themes | Latest | Dark/light mode |
| **Testing** | Playwright | Latest | Tests E2E |
| **Deploy** | Vercel | Latest | Hosting gratuito |

---

## 📱 **Funcionalidades por Rol**

### 👨‍💼 **Administrador**

#### **📚 Gestión de Libros**
- ✅ **Registrar libros**: Título, autor, ISBN, categorías, descripción e imagen de portada
- ✅ **Editar libros**: Modificar cualquier campo de un libro existente
- ✅ **Eliminar libros**: Con confirmación para evitar eliminaciones accidentales
- ✅ **Vista grid/lista**: Cambio dinámico de vista para mejor exploración
- ✅ **Búsqueda en tiempo real**: Por título, autor o ISBN con normalización de texto
- ✅ **Filtros por categoría**: Pills seleccionables + menú desplegable para más categorías

#### **📋 Gestión de Préstamos**
- ✅ **Asignar libros**: Seleccionar usuario y configurar días de préstamo (1–90 días)
- ✅ **Devolver libros**: Desasignación con actualización automática de inventario
- ✅ **Control de cantidad**: Actualización automática de ejemplares disponibles
- ✅ **Notificación por email**: Email automático al usuario al asignar un libro

#### **⚠️ Control de Vencidos**
- ✅ **Dashboard de vencidos**: Vista dedicada con todos los préstamos expirados
- ✅ **Recordatorios manuales**: Enviar email de recordatorio a usuarios específicos
- ✅ **Indicadores visuales**: Días vencidos destacados con colores de urgencia

#### **👥 Gestión de Usuarios**
- ✅ **Lista de usuarios**: Ver todos los registrados con nombre, email y rol
- ✅ **Búsqueda de usuarios**: Por nombre o correo electrónico
- ✅ **Diferenciación visual**: Icono y badge diferente para admin vs usuario

### 👤 **Usuario Regular**

#### **📖 Catálogo de Libros**
- ✅ **Explorar catálogo**: Todos los libros con estado de disponibilidad
- ✅ **Búsqueda avanzada**: Por título, autor, ISBN con filtros de categoría y estado
- ✅ **Detalle de libro**: Descripción completa, autor, ISBN, categorías e imagen
- ✅ **Disponibilidad**: Indicador visual claro de libros disponibles vs prestados

#### **📚 Mis Libros**
- ✅ **Préstamos activos**: Ver únicamente los libros asignados al usuario
- ✅ **Fechas de vencimiento**: Visualización clara con indicadores de urgencia
- ✅ **Estado de cada préstamo**: Vigente, por vencer o vencido

#### **👤 Perfil**
- ✅ **Información personal**: Nombre, email y rol del usuario
- ✅ **Diseño visual**: Avatar con iniciales y badge de rol

---

## 🗄️ **Modelos de Datos**

> Modelos idénticos a la aplicación Android para compatibilidad total con Firestore compartido.

### **📚 Modelo Book**

```typescript
interface Book {
  id: string;
  title: string;
  description: string;
  author: string;
  isbn: string;
  categories: string[];
  imageUrl?: string;
  quantity: number;
  status: 'Disponible' | 'No disponible';
  assignedTo?: string[];
  assignedWithNames?: string[];
  assignedToEmails?: string[];
  assignedDates?: Timestamp[];
  loanExpirationDates?: Timestamp[];
  createdDate?: Timestamp;
  lastEditedDate?: Timestamp;
}
```

### **👤 Modelo User**

```typescript
interface User {
  uid: string;
  name: string;
  email: string;
  role: 'admin' | 'usuario';
}
```

---

## 📧 **Sistema de Notificaciones por Email**

### **🎨 Templates Profesionales**

- **HTML5 Responsive**: Compatible con clientes de email móviles y desktop
- **Gradientes y colores dinámicos**: El header cambia según el tipo de notificación
- **Branding de la iglesia**: Mensaje motivacional personalizado
- **Tipografía premium**: Segoe UI para máxima legibilidad

### **📨 Tipos de Emails**

| Tipo | Destinatario | Trigger |
|------|-------------|---------|
| **Asignación de libro** | Usuario + Admin | Al asignar un préstamo |
| **Recordatorio de vencimiento** | Usuario | Manual desde panel de vencidos |

Los emails se envían vía **Brevo API v3**. Si `VITE_BREVO_API_KEY` está vacío, el sistema corre en **modo demo** y loguea los emails en consola.

---

## 🔒 **Seguridad**

### **Firestore Security Rules**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /users/{uid} {
      allow read: if request.auth.uid == uid || isAdmin();
      allow create: if request.auth.uid == uid
                    && request.resource.data.role == 'usuario';
      allow update: if (request.auth.uid == uid
                    && request.resource.data.role == resource.data.role)
                    || isAdmin();
      allow delete: if isAdmin();
    }
    match /books/{bookId} {
      allow read: if request.auth != null;
      allow create, update, delete: if isAdmin();
    }
  }
}
```

### **Protección de Rutas**

- `ProtectedRoute` valida sesión activa antes de renderizar cualquier página
- Rutas `/admin/*` restringidas a usuarios con `role: 'admin'`
- Redireccionamiento automático según rol al iniciar sesión

---

## 📁 **Estructura del Proyecto**

```
LibraryInventoryWeb/
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 common/          # Sidebar, Navbar, SearchBar, ThemeToggle...
│   │   │   └── 📁 ui/              # shadcn/ui: Button, Input, Dialog...
│   │   ├── 📁 contexts/
│   │   │   ├── AuthContext.tsx     # Sesión y autenticación
│   │   │   └── NotificationContext.tsx
│   │   ├── 📁 models/
│   │   │   ├── Book.ts             # Modelo de libro (= Android)
│   │   │   ├── User.ts             # Modelo de usuario (= Android)
│   │   │   └── Loan.ts
│   │   ├── 📁 pages/
│   │   │   ├── 📁 admin/           # Dashboard, Libros, Usuarios, Vencidos
│   │   │   ├── 📁 user/            # Catálogo, Mis Libros, Perfil
│   │   │   └── 📁 auth/            # Login, Registro, Recuperar contraseña
│   │   ├── 📁 services/
│   │   │   ├── 📁 firebase/        # auth, books, users, storage services
│   │   │   └── 📁 email/           # Brevo client + email templates
│   │   └── 📁 utils/
│   │       ├── constants.ts
│   │       ├── validators.ts       # Schemas Zod
│   │       └── formatters.ts
│   ├── 📁 tests/                   # Playwright E2E tests
│   ├── 📄 .env.example
│   ├── 📄 tailwind.config.js
│   └── 📄 vite.config.ts
├── 📄 .gitignore
└── 📄 README.md
```

---

## ⚙️ **Configuración e Instalación**

### **📋 Requisitos del Sistema**

| Componente | Versión | Descripción |
|------------|---------|-------------|
| **Node.js** | 18+ | Runtime de JavaScript |
| **npm** | 9+ | Gestor de paquetes |
| **Firebase** | Cuenta activa | Auth + Firestore |
| **Brevo** | Cuenta activa | Emails transaccionales (opcional) |

### **🔧 Instalación**

```bash
# 1. Clonar
git clone https://github.com/JhonnyXT/LibraryInventoryWeb.git
cd LibraryInventoryWeb/frontend

# 2. Instalar dependencias
npm install

# 3. Configurar entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Iniciar desarrollo
npm run dev
# → http://localhost:5173
```

### **🔐 Configurar Firebase**

1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilitar **Authentication** con Email/Contraseña y Google Sign-In
3. Crear base de datos **Firestore** en modo producción
4. Publicar las **Firestore Security Rules** (ver sección Seguridad)
5. Crear manualmente el primer usuario admin en Firestore con `role: 'admin'`

---

## 🚀 **Deploy en Vercel**

```bash
npm i -g vercel
vercel --prod
```

O conectar el repositorio directamente desde [vercel.com](https://vercel.com).

Después del deploy:
1. Agregar las variables de entorno en **Vercel Dashboard → Settings → Environment Variables**
2. Agregar el dominio en **Firebase Console → Authentication → Dominios autorizados**

---

## 🧪 **Testing**

```bash
# Instalar browsers (primera vez)
npx playwright install

# Ejecutar tests
npx playwright test

# Ver reporte visual
npx playwright show-report
```

| Archivo | Tests | Descripción |
|---------|-------|-------------|
| `auth.spec.ts` | 13 | Login, registro, Google Sign-In, recuperar contraseña |
| `admin-flow.spec.ts` | 13 | Gestión de libros, asignaciones, vencidos, usuarios |

---

## 📊 **Categorías de Libros**

22 categorías predefinidas, idénticas a la app Android:

Biblia y Teología · Vida cristiana · Liderazgo · Familia y Matrimonio · Devocional · Predicación · Evangelismo · Ministerio · Historia · Biografías · Finanzas · Salud · Niños y Jóvenes · Oración · Adoración · Consejería · Misiones · Profecía · Apologética · Espiritualidad · Educación · Otros

---

## 🔗 **Relación con la App Android**

Ambas apps comparten el mismo proyecto Firebase (`libraryinventoryapp`), los mismos modelos de datos y los mismos templates de email.

| Característica | Web | Android |
|---|---|---|
| Gestión de libros | ✅ | ✅ |
| Gestión de préstamos | ✅ | ✅ |
| Control de vencidos | ✅ | ✅ |
| Notificaciones email | ✅ | ✅ |
| Escaneo de ISBN | ❌ | ✅ |
| Notificaciones push | ❌ | ✅ |
| Lista de deseos | ❌ | ✅ |

---

## 🤝 **Contribución**

1. Fork del repositorio
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'feat: agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

**Estándares**: TypeScript estricto · commits en español · componentes funcionales con hooks · clases Tailwind · schemas Zod para formularios

---

## 📄 **Licencia**

Este proyecto está bajo la Licencia ISC. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 📞 **Contacto y Soporte**

- **🐛 Bugs**: [Crear issue](https://github.com/JhonnyXT/LibraryInventoryWeb/issues)
- **💡 Funcionalidades**: [Discusiones](https://github.com/JhonnyXT/LibraryInventoryWeb/discussions)
- **📱 App Android**: [LibraryInventoryApp](https://github.com/JhonnyXT/LibraryInventoryApp)
