# Portafolio Personal

Portafolio moderno construido con Next.js 14+, TypeScript, Tailwind CSS y Framer Motion.

## 🚀 Stack Tecnológico

- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Animaciones:** Framer Motion
- **Deployment:** Vercel (recomendado)

## 📁 Estructura del Proyecto

```
portafolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout principal
│   │   ├── page.tsx         # Página de inicio
│   │   └── globals.css      # Estilos globales
│   ├── components/
│   │   ├── Header.tsx       # Navbar
│   │   ├── Footer.tsx       # Footer
│   │   ├── ProjectCard.tsx  # Tarjeta de proyecto
│   │   └── ContactForm.tsx  # Formulario de contacto
│   ├── types/
│   │   └── index.ts         # Tipos TypeScript
│   └── data/
│       └── projects.ts      # Datos de proyectos
├── public/
│   └── assets/              # Imágenes y recursos
└── package.json
```

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🎨 Personalización

1. **Información personal:** Edita [src/app/page.tsx](src/app/page.tsx) para cambiar tu nombre y descripción
2. **Proyectos:** Modifica [src/data/projects.ts](src/data/projects.ts) para agregar tus proyectos
3. **Estilos:** Personaliza colores en [tailwind.config.ts](tailwind.config.ts)
4. **Redes sociales:** Actualiza los enlaces en [src/components/Footer.tsx](src/components/Footer.tsx)

## 🌐 Despliegue

### Vercel (Recomendado)
1. Crea una cuenta en [Vercel](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Despliega automáticamente

### Otras opciones
- Netlify
- Render
- Railway

## 📝 Licencia

ISC
