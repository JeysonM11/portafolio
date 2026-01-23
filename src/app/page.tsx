"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import ProfileImage from "@/components/ProfileImage";
import ScrollAnimation from "@/components/ScrollAnimation";
import ScrollProgress from "@/components/ScrollProgress";
import ParticlesBackground from "@/components/ParticlesBackground";
import ScrollToTop from "@/components/ScrollToTop";
import { projects } from "@/data/projects";

export default function Home() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const targetPosition = element.getBoundingClientRect().top + window.scrollY;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      const duration = 1500;
      let start: number | null = null;

      const animation = (currentTime: number) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        
        const ease = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        
        window.scrollTo(0, startPosition + distance * ease(progress));

        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <ScrollProgress />
      <ScrollToTop />
      <Header />
      
      <main>
        {/* Hero Section */}
        <section id="inicio" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
          {/* Particles Background */}
          <ParticlesBackground />
          
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Profile Image */}
              <ScrollAnimation direction="left" scale>
                <ProfileImage />
              </ScrollAnimation>

              {/* Text Content */}
              <div className="flex-1 text-center lg:text-left space-y-6">
                <ScrollAnimation direction="right" delay={0.2}>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                    Hola, soy{" "}
                    <span className="bg-gradient-to-r from-primary-400 to-cyber-500 bg-clip-text text-transparent">
                      Jeyson Miranda
                    </span>
                  </h1>
                </ScrollAnimation>
                <ScrollAnimation direction="right" delay={0.3}>
                  <p className="text-xl sm:text-2xl text-zinc-400 font-light">
                    Desarrollador Web
                  </p>
                </ScrollAnimation>
                <ScrollAnimation direction="right" delay={0.4} blur>
                  <p className="text-base text-zinc-500 leading-relaxed max-w-2xl">
                    Especializado en desarrollo backend con sólida experiencia en Java, Spring Boot, PHP Laravel, 
                    Node.js y Python. Experto en diseño e implementación de APIs RESTful escalables, 
                    arquitectura de microservicios y bases de datos relacionales (PostgreSQL) y NoSQL (MongoDB). 
                    Me enfoco en construir sistemas robustos, seguros y de alto rendimiento.
                  </p>
                </ScrollAnimation>
              </div>
            </div>

            <ScrollAnimation delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-8">
                <a 
                  href="#proyectos"
                  onClick={(e) => handleSmoothScroll(e, '#proyectos')}
                  className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-lg shadow-primary-500/30 cursor-pointer"
                >
                  Ver Proyectos
                </a>
                <a 
                  href="#contacto"
                  onClick={(e) => handleSmoothScroll(e, '#contacto')}
                  className="border border-zinc-800 hover:bg-zinc-900 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 cursor-pointer"
                >
                  Contactar
                </a>
                <a 
                  href="/assets/jeyson-miranda.pdf" 
                  download
                  className="border-2 border-cyber-500 text-cyber-400 hover:bg-cyber-500 hover:text-black px-8 py-4 rounded-lg font-medium transition-all duration-200 flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Descargar CV
                </a>
              </div>
            </ScrollAnimation>

            {/* Social Links */}
            <ScrollAnimation delay={0.6}>
              <div className="flex gap-4 justify-center lg:justify-start pt-8">
                <a href="https://github.com/JeysonM11" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:border-primary-500 hover:bg-zinc-800 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/jeyson-miranda/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:border-primary-500 hover:bg-zinc-800 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experiencia" className="py-32 px-6 bg-zinc-900/30">
          <div className="max-w-4xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-20">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Experiencia</h2>
                <p className="text-zinc-500 text-lg">Mi trayectoria profesional</p>
              </div>
            </ScrollAnimation>

            <div className="space-y-12">
              {/* Experience Item 1 */}
              <ScrollAnimation delay={0.1}>
                <div className="relative pl-8 border-l-2 border-cyan-500">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-500 rounded-full"></div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-cyan-500/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">Pasante de Desarrollo de Software</h3>
                      <span className="text-sm text-zinc-500">Feb 2024 - Dic 2025</span>
                    </div>
                    <p className="text-cyan-400 mb-3">Fundación Universitaria Tecnológico Confenalco</p>
                    <p className="text-zinc-400 leading-relaxed">
                      Desarrollo de aplicaciones web, abarcando desde el análisis de requisitos hasta la implementación 
                      de funcionalidades, con buenas prácticas de codificación y validación mediante pruebas para 
                      garantizar soluciones eficientes, mantenibles y orientadas al usuario.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Experience Item 2 */}
              <ScrollAnimation delay={0.2}>
                <div className="relative pl-8 border-l-2 border-cyan-500">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-500 rounded-full"></div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-cyan-500/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">Desarrollador Web</h3>
                      <span className="text-sm text-zinc-500">May 2023 - Oct 2023</span>
                    </div>
                    <p className="text-cyan-400 mb-3">Kncepto Digital SAS</p>
                    <p className="text-zinc-400 leading-relaxed">
                      Optimización de funcionalidades en aplicaciones, creando soluciones escalables y de alto rendimiento. 
                      Trabajo colaborativo para mejorar la experiencia del usuario, afrontando desafíos técnicos con 
                      enfoque en aprendizaje continuo e innovación.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Experience Item 3 */}
              <ScrollAnimation delay={0.3}>
                <div className="relative pl-8 border-l-2 border-cyan-500">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-500 rounded-full"></div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-cyan-500/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">Analista de Pruebas Funcionales</h3>
                      <span className="text-sm text-zinc-500">Mar 2022 - Jul 2022</span>
                    </div>
                    <p className="text-cyan-400 mb-3">PIRA</p>
                    <p className="text-zinc-400 leading-relaxed">
                      Diseño y ejecución de planes y casos de prueba, asegurando una cobertura integral de las 
                      funcionalidades de la aplicación y validando que el software cumpla con los requisitos 
                      especificados y los estándares de calidad.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="educacion" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-20">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Educación</h2>
                <p className="text-zinc-500 text-lg">Mi formación académica</p>
              </div>
            </ScrollAnimation>

            <div className="space-y-12">
              {/* Education Item 1 */}
              <ScrollAnimation delay={0.1}>
                <div className="relative pl-8 border-l-2 border-primary-500">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-primary-500 rounded-full"></div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-primary-500/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">Ingeniero de Sistemas</h3>
                      <span className="text-sm text-zinc-500">Ago 2024 - Presente</span>
                    </div>
                    <p className="text-primary-400 mb-3">Fundación Universitaria Tecnológico Confenalco</p>
                    <p className="text-zinc-400 leading-relaxed">
                      Cursando el programa profesional de Ingeniería de Sistemas, profundizando en arquitecturas 
                      de software, desarrollo de sistemas empresariales y mejores prácticas de ingeniería.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Education Item 2 */}
              <ScrollAnimation delay={0.2}>
                <div className="relative pl-8 border-l-2 border-primary-500">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-primary-500 rounded-full"></div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-primary-500/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">Tecnólogo en Desarrollo de Software</h3>
                      <span className="text-sm text-zinc-500">Ago 2021 - Jun 2024</span>
                    </div>
                    <p className="text-primary-400 mb-3">Fundación Universitaria Tecnológico Confenalco · GPA: 4.80</p>
                    <p className="text-zinc-400 leading-relaxed">
                      Formación técnica en desarrollo de software con excelente rendimiento académico. 
                      Fundamentos sólidos en programación, bases de datos, desarrollo web y metodologías ágiles.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="habilidades" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-16">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Habilidades</h2>
                <p className="text-zinc-500 text-lg">Tecnologías y herramientas que domino</p>
              </div>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Backend */}
              <ScrollAnimation delay={0.1} direction="left">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all">
                  <div className="text-2xl mb-4">⚙️</div>
                  <h3 className="text-xl font-bold text-white mb-4">Backend</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Java', 'Spring Boot', 'PHP', 'Laravel', 'Node.js', 'Express', 'Python'].map((skill) => (
                      <span key={skill} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Databases & APIs */}
              <ScrollAnimation delay={0.2}>
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all">
                  <div className="text-2xl mb-4">💾</div>
                  <h3 className="text-xl font-bold text-white mb-4">Bases de Datos & APIs</h3>
                  <div className="flex flex-wrap gap-2">
                    {['PostgreSQL', 'MongoDB', 'MySQL', 'REST APIs', 'GraphQL', 'Redis'].map((skill) => (
                      <span key={skill} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Frontend */}
              <ScrollAnimation delay={0.3} direction="right">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all">
                  <div className="text-2xl mb-4">🎨</div>
                  <h3 className="text-xl font-bold text-white mb-4">Frontend</h3>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'].map((skill) => (
                      <span key={skill} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>

              {/* Tools */}
              <ScrollAnimation delay={0.3} direction="right">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all">
                  <div className="text-2xl mb-4">🛠️</div>
                  <h3 className="text-xl font-bold text-white mb-4">Herramientas</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Git', 'Docker', 'VS Code', 'Figma', 'Postman', 'Linux'].map((skill) => (
                      <span key={skill} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-32 px-6 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-20">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Servicios</h2>
                <p className="text-zinc-500 text-lg">¿Qué puedo hacer por ti?</p>
              </div>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollAnimation delay={0.1}>
                <div className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 hover:bg-zinc-900 transition-all">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💻</div>
                  <h3 className="text-lg font-bold text-white mb-3">Desarrollo Web</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Sitios web modernos, rápidos y responsivos con las últimas tecnologías
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 hover:bg-zinc-900 transition-all">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🎨</div>
                  <h3 className="text-lg font-bold text-white mb-3">UI/UX Design</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Interfaces intuitivas y atractivas que mejoran la experiencia del usuario
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.3}>
                <div className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 hover:bg-zinc-900 transition-all">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">⚡</div>
                  <h3 className="text-lg font-bold text-white mb-3">APIs REST</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Desarrollo de APIs escalables y bien documentadas para tus aplicaciones
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.4}>
                <div className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-cyan-500/50 hover:bg-zinc-900 transition-all">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🚀</div>
                  <h3 className="text-lg font-bold text-white mb-3">Optimización</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Mejora del rendimiento y SEO de tu sitio web existente
                  </p>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="proyectos" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-20">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Proyectos</h2>
                <p className="text-zinc-500 text-lg">Algunos de mis trabajos recientes</p>
              </div>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-32 px-6">
          <div className="max-w-xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-16">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">¿Listo para trabajar juntos?</h2>
                <p className="text-zinc-500 text-lg">Estoy disponible para proyectos freelance y oportunidades laborales</p>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={0.2}>
              <ContactForm />
            </ScrollAnimation>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
