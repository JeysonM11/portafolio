import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Sistema de Predicción de Desnutrición Infantil",
    description: "Aplicación web con Machine Learning para detectar desnutrición en niños menores de 5 años. Modelo Random Forest con 98.95% de precisión entrenado con 1,902 registros reales. Backend FastAPI y Frontend React con visualización de datos.",
    image: "/assets/project1.jpg",
    technologies: ["React", "TypeScript", "Python", "FastAPI", "Scikit-learn", "Chart.js", "Tailwind CSS"],
    githubUrl: "https://github.com/JeysonM11/prediccion_desnutricion",
  },
  {
    id: 2,
    title: "Sistema de Gestión de Prácticas",
    description: "Plataforma web para gestión de prácticas profesionales y pasantías universitarias. Permite registro de estudiantes, empresas, seguimiento de solicitudes, evaluaciones y generación de reportes. Desarrollado con Laravel y Livewire.",
    image: "/assets/project2.jpg",
    technologies: ["PHP", "Laravel", "Livewire", "MySQL", "Tailwind CSS", "Alpine.js"],
    githubUrl: "https://github.com/JeysonM11/pegasus",
  },
  {
    id: 3,
    title: "Sistema Portuario",
    description: "Sistema web para gestión de operaciones portuarias y transportes marítimos. Procesamiento de manifiestos DIAN, tracking de contenedores, gestión de buques, arribos y documentos. Dashboard con estadísticas en tiempo real.",
    image: "/assets/project3.jpg",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
    githubUrl: "https://github.com/JeysonM11/CIA_Transportadora",
  },
];
