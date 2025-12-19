import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Proyecto 1",
    description: "Descripción del proyecto 1. Una aplicación web moderna construida con las últimas tecnologías.",
    image: "/assets/project1.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/tuusuario/proyecto1",
    liveUrl: "https://proyecto1.com",
  },
  {
    id: 2,
    title: "Proyecto 2",
    description: "Descripción del proyecto 2. Sistema de gestión con interfaz intuitiva y diseño responsive.",
    image: "/assets/project2.jpg",
    technologies: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/tuusuario/proyecto2",
    liveUrl: "https://proyecto2.com",
  },
  {
    id: 3,
    title: "Proyecto 3",
    description: "Descripción del proyecto 3. API RESTful escalable y documentada con Swagger.",
    image: "/assets/project3.jpg",
    technologies: ["Express", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/tuusuario/proyecto3",
  },
];
