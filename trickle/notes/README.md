# Sistema de Gestión con Control de Roles

Sistema web de gestión empresarial con autenticación de usuarios y control de roles.

## 🚀 Características

- **Autenticación de usuarios** con sistema de login seguro
- **Control de roles**: Usuario, SuperUsuario y Administrador
- **Dashboard interactivo** con estadísticas en tiempo real
- **Gráficos visuales**: gráfico de líneas y pastel
- **Tabla de usuarios** con información de último acceso
- **Navegación lateral** con menús desplegables
- **Interfaz responsive** optimizada para todos los dispositivos

## 👥 Usuarios de Prueba

### Administradores
- **Usuario**: admin1 | **Contraseña**: admin123
- **Usuario**: admin2 | **Contraseña**: admin123

### SuperUsuarios
- **Usuario**: super1 | **Contraseña**: super123
- **Usuario**: super2 | **Contraseña**: super123

### Usuarios
- **Usuario**: user1 | **Contraseña**: user123
- **Usuario**: user2 | **Contraseña**: user123

## 📁 Estructura del Proyecto

```
/
├── index.html              # Página de login
├── dashboard.html          # Panel de control
├── app.js                  # Lógica principal del login
├── dashboard-app.js        # Lógica principal del dashboard
├── components/
│   ├── Alert.js           # Componente de alertas
│   ├── Topbar.js          # Barra superior de navegación
│   ├── Sidebar.js         # Menú lateral
│   ├── StatCard.js        # Tarjetas estadísticas
│   ├── LineChart.js       # Gráfico de líneas
│   ├── PieChart.js        # Gráfico de pastel
│   └── UserTable.js       # Tabla de usuarios
└── trickle/
    └── notes/
        └── README.md      # Este archivo
```

## 🎨 Diseño

- **Color principal**: Morado (#7c3aed)
- **Estilo**: Moderno y profesional
- **Framework CSS**: TailwindCSS
- **Iconos**: Lucide Icons

## 🔧 Tecnologías

- React 18
- TailwindCSS
- Chart.js
- Trickle Database
- Lucide Icons

## 📊 Base de Datos

La aplicación utiliza Trickle Database con la siguiente estructura:

**Tabla: user**
- Username (texto)
- Password (texto)
- Role (texto: Usuario, SuperUsuario, Administrador)
- Name (texto)
- Avatar (texto - URL)
- LastLogin (fecha/hora)

## 🔐 Seguridad

- Sistema de autenticación basado en credenciales
- Protección de rutas (redirección automática si no está autenticado)
- Actualización automática de último login
- Gestión de sesión mediante localStorage

## 📱 Funcionalidades del Dashboard

1. **Tarjetas estadísticas**: Muestra totales por rol
2. **Gráfico de actividad mensual**: Visualiza tendencias
3. **Distribución por roles**: Gráfico de pastel
4. **Tabla de usuarios**: Lista completa con último acceso
5. **Navegación lateral**: Acceso rápido a secciones
6. **Perfil de usuario**: Información y cierre de sesión

## 🎯 Versión

**Versión actual**: 1.0.0

---

**© 2025 Sistema de Gestión**