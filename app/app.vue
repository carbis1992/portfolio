<template>
  <div class="portfolio">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Frontend Developer</h1>
          <p class="hero-subtitle">
            Especializada en Vue.js con más de 5 años de experiencia desarrollando aplicaciones web modernas
          </p>
          <div class="hero-cta">
            <button @click="scrollToSection('about')" class="btn-primary">Conoce más</button>
            <button @click="scrollToSection('contact')" class="btn-secondary">Contactar</button>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
      <div class="container">
        <h2 class="section-title">Sobre mí</h2>
        <div class="about-content">
          <p>
            Soy desarrolladora Frontend especializada en Vue.js con más de 5 años de experiencia 
            desarrollando aplicaciones web modernas. A lo largo de mi carrera he trabajado en 
            interfaces complejas y plataformas de datos en tiempo real, incluyendo dashboards de 
            KPIs, plataformas de Service Desk y soluciones e-commerce.
          </p>
          <p>
            En mi último rol participé en el diseño e implementación de la arquitectura frontend 
            de una aplicación desarrollada desde cero utilizando Vue 3, TypeScript y Composition API, 
            integrando datos en tiempo real y trabajando en un entorno basado en microservicios.
          </p>
          <p>
            Disfruto colaborar con equipos multidisciplinarios y construir soluciones frontend 
            escalables y mantenibles.
          </p>
        </div>
      </div>
    </section>

    <!-- Experience Section -->
    <section id="experience" class="experience">
      <div class="container">
        <h2 class="section-title">Experiencia</h2>
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-year">2025 - 2026</div>
            <div class="timeline-content">
              <h3>Senior Frontend Developer</h3>
              <h4>QUANTION BARCELONA</h4>
              <ul>
                <li>Participación en el diseño e implementación de la arquitectura frontend utilizando Vue 3, Composition API, TypeScript, Pinia y Vite</li>
                <li>Integración de datos en tiempo real mediante SignalR (WebSockets)</li>
                <li>Desarrollo de lógica compleja de UI para dashboards dinámicos con FusionCharts y OpenLayers</li>
                <li>Implementación de componentes reutilizables y arquitectura responsive</li>
                <li>Integración de estructuras de datos jerárquicas provenientes de APIs de microservicios</li>
                <li>Implementación de feature flags para despliegues controlados</li>
                <li>Desarrollo de tests unitarios con Vitest</li>
              </ul>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-year">2022 - 2024</div>
            <div class="timeline-content">
              <h3>Frontend Developer</h3>
              <h4>ACCENTURE BARCELONA</h4>
              <ul>
                <li>Desarrollo y mantenimiento de aplicaciones web tipo Service Desk</li>
                <li>Migración de aplicaciones de Vue 2 a Vue 3 utilizando Composition API y Pinia</li>
                <li>Mejora de rendimiento mediante Vite</li>
                <li>Desarrollo con arquitectura de microfrontends utilizando Single SPA</li>
                <li>Integración de APIs REST y feature flags</li>
              </ul>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-year">2020 - 2022</div>
            <div class="timeline-content">
              <h3>Full Stack Developer</h3>
              <h4>ACCENTURE ARGENTINA</h4>
              <ul>
                <li>Desarrollo de aplicaciones web bajo metodologías ágiles (Scrum)</li>
                <li>Enfoque principal en desarrollo frontend con Vue.js, JavaScript y SASS</li>
                <li>Implementación de nuevas funcionalidades y resolución de bugs a partir de user stories</li>
                <li>Consumo de APIs REST y manipulación de datos JSON</li>
              </ul>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-year">2019 - 2020</div>
            <div class="timeline-content">
              <h3>Web Developer</h3>
              <h4>MIRACLE DEVS</h4>
              <ul>
                <li>Participación en el desarrollo de aplicaciones web</li>
                <li>Tecnologías: HTML, CSS, SASS, JavaScript, PHP, Laravel</li>
                <li>Control de versiones con GitHub y GitLab</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section -->
    <section id="skills" class="skills">
      <div class="container">
        <h2 class="section-title">Habilidades Técnicas</h2>
        <div class="skills-grid">
          <div class="skill-category">
            <h3>Frontend</h3>
            <div class="skill-tags">
              <span class="skill-tag">Vue.js (Vue 2 & Vue 3)</span>
              <span class="skill-tag">JavaScript</span>
              <span class="skill-tag">TypeScript</span>
            </div>
          </div>

          <div class="skill-category">
            <h3>Frameworks y herramientas</h3>
            <div class="skill-tags">
              <span class="skill-tag">Pinia</span>
              <span class="skill-tag">Vite</span>
              <span class="skill-tag">Webpack</span>
              <span class="skill-tag">SCSS</span>
              <span class="skill-tag">Tailwind</span>
              <span class="skill-tag">Vuetify</span>
              <span class="skill-tag">Bootstrap</span>
            </div>
          </div>

          <div class="skill-category">
            <h3>Arquitectura y testing</h3>
            <div class="skill-tags">
              <span class="skill-tag">Microfrontends</span>
              <span class="skill-tag">Vitest</span>
              <span class="skill-tag">Feature Flags</span>
            </div>
          </div>

          <div class="skill-category">
            <h3>Integración backend</h3>
            <div class="skill-tags">
              <span class="skill-tag">REST APIs</span>
              <span class="skill-tag">WebSockets (SignalR)</span>
              <span class="skill-tag">Microservices</span>
            </div>
          </div>

          <div class="skill-category">
            <h3>DevOps & herramientas</h3>
            <div class="skill-tags">
              <span class="skill-tag">Git</span>
              <span class="skill-tag">GitLab</span>
              <span class="skill-tag">GitHub</span>
              <span class="skill-tag">Jenkins</span>
              <span class="skill-tag">Docker</span>
              <span class="skill-tag">SonarQube</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Education Section -->
    <section id="education" class="education">
      <div class="container">
        <h2 class="section-title">Educación</h2>
        <div class="education-grid">
          <div class="education-item">
            <h3>Técnico Superior en Desarrollo de Software</h3>
            <p class="institution">Instituto Brigadier López</p>
            <p class="year">2018 – 2020</p>
          </div>

          <div class="education-item">
            <h3>Cursos adicionales</h3>
            <ul>
              <li>JavaScript — CoderHouse</li>
              <li>React JS — CoderHouse</li>
              <li>Full Stack Web Development — Acámica</li>
            </ul>
          </div>

          <div class="education-item">
            <h3>Idiomas</h3>
            <ul>
              <li>Español — Nativo</li>
              <li>English — Intermedio profesional</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
      <div class="container">
        <h2 class="section-title">Contacto</h2>
        <div class="contact-content">
          <p>Me encantaría escuchar tus proyectos y participar en la construcción de soluciones frontend escalables y modernas.</p>
          
          <div class="contact-info">
            <div class="contact-item" @click="copyToClipboard('carlabisagnibalon@gmail.com', 'email')" title="Click para copiar">
              <div class="contact-icon">✉</div>
              <div class="contact-details">
                <h4>Email</h4>
                <p>carlabisagnibalon@gmail.com</p>
              </div>
              <div v-if="copiedEmail" class="copied-indicator">✓ Copiado</div>
            </div>
            <div class="contact-item" @click="copyToClipboard('+34 631 35 14 90', 'phone')" title="Click para copiar">
              <div class="contact-icon">📱</div>
              <div class="contact-details">
                <h4>Teléfono</h4>
                <p>+34 631 35 14 90</p>
              </div>
              <div v-if="copiedPhone" class="copied-indicator">✓ Copiado</div>
            </div>
          </div>
          
          <div class="contact-links">
            <a href="https://www.linkedin.com/in/carlabisagni/" target="_blank" class="contact-link">
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/carbis1992" target="_blank" class="contact-link">
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const copiedEmail = ref(false)
const copiedPhone = ref(false)

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

const copyToClipboard = async (text, type) => {
  try {
    await navigator.clipboard.writeText(text)
    
    if (type === 'email') {
      copiedEmail.value = true
      setTimeout(() => {
        copiedEmail.value = false
      }, 2000)
    } else if (type === 'phone') {
      copiedPhone.value = true
      setTimeout(() => {
        copiedPhone.value = false
      }, 2000)
    }
  } catch (err) {
    console.error('Error al copiar al portapapeles:', err)
    // Fallback para navegadores que no soportan clipboard API
    const textArea = document.createElement('textarea')
    textArea.value = text
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
    
    if (type === 'email') {
      copiedEmail.value = true
      setTimeout(() => copiedEmail.value = false, 2000)
    } else if (type === 'phone') {
      copiedPhone.value = true
      setTimeout(() => copiedPhone.value = false, 2000)
    }
  }
}
</script>

<style>
/* Import Inter font - debe ir al principio */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

/* Global styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #1e293b;
}

/* Portfolio styles */
.portfolio {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  color: #1e293b;
  background: #ffffff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  color: #1e293b;
}

/* Hero Section */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  background: linear-gradient(45deg, #fff, #e2e8f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  opacity: 0.9;
}

.hero-cta {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: white;
  color: #3896d7;
}

.btn-primary:hover {
  background: #f1f5f9;
  transform: translateY(-2px);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #3b82f6;
}

/* About Section */
.about {
  padding: 3rem 0;
  background: #f8fafc;
}

.about-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.about-content p {
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
  color: #64748b;
}

/* Experience Section */
.experience {
  padding: 3rem 0;
}

.timeline {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 100%;
  background: #3b82f6;
}

.timeline-item {
  display: flex;
  margin-bottom: 3rem;
  position: relative;
}

.timeline-item:nth-child(odd) {
  flex-direction: row-reverse;
}

.timeline-item:nth-child(odd) .timeline-content {
  text-align: right;
  padding-right: 2rem;
}

.timeline-item:nth-child(even) .timeline-content {
  padding-left: 2rem;
}

.timeline-year {
  flex: 0 0 120px;
  font-weight: 600;
  color: #3b82f6;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.timeline-content {
  flex: 1;
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}

.timeline-content h3 {
  color: #1e293b;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
}

.timeline-content h4 {
  color: #3b82f6;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.timeline-content ul {
  list-style: none;
}

.timeline-content ul li {
  margin-bottom: 0.5rem;
  color: #64748b;
  position: relative;
  padding-left: 1rem;
}

.timeline-content ul li::before {
  content: '•';
  color: #3b82f6;
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* Skills Section */
.skills {
  padding: 3rem 0;
  background: #f8fafc;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.skill-category {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}

.skill-category h3 {
  margin-bottom: 1.5rem;
  color: #1e293b;
  font-size: 1.2rem;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  background: rgba(16, 185, 129, 0.51);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Education Section */
.education {
  padding: 3rem 0;
}

.education-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.education-item {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}

.education-item h3 {
  margin-bottom: 1rem;
  color: #1e293b;
}

.institution {
  color: rgb(16, 185, 129);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.year {
  color: #64748b;
  margin-bottom: 1.5rem;
}

.education-item ul {
  list-style: none;
}

.education-item ul li {
  margin-bottom: 0.5rem;
  color: #64748b;
  position: relative;
  padding-left: 1rem;
}

.education-item ul li::before {
  content: '•';
  color: rgba(16, 185, 129, 0.51);
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* Contact Section */
.contact {
  padding: 3rem 0;
  background: #f8fafc;
  text-align: center;
}

.contact-content {
  max-width: 600px;
  margin: 0 auto;
}

.contact-content > p {
  font-size: 1.1rem;
  color: #64748b;
  margin-bottom: 2rem;
}

.contact-info {
  display: flex;
  gap: 2rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  min-width: 280px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  position: relative;
}

.contact-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px -3px rgb(0 0 0 / 0.1);
  background: #f8fafc;
}

.contact-item:active {
  transform: translateY(-2px);
}

.copied-indicator {
  position: absolute;
  top: -10px;
  right: 10px;
  background: #10b981;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.contact-icon {
  font-size: 2rem;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
}

.contact-details {
  text-align: left;
  width: 215px;
}
.contact-details h4 {
  color: #1e293b;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  margin: 0 0 0.5rem 0;
}

.contact-details p {
  color: #64748b;
  font-size: 0.95rem;
  margin: 0;
  font-weight: 500;
}

.contact-links {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.contact-link {
  background: rgba(16, 185, 129, 0.51);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.contact-link:hover {
  background: #06b6d4;
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .timeline::before {
    left: 20px;
  }
  
  .timeline-item {
    flex-direction: column !important;
    padding-left: 40px;
  }
  
  .timeline-item .timeline-content {
    text-align: left !important;
    padding: 1.5rem !important;
  }
  
  .timeline-year {
    position: absolute;
    left: -30px;
    background: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.9rem;
  }
  
  .hero-cta {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 200px;
  }
  
  .contact-links {
    flex-direction: column;
    align-items: center;
  }
}
</style>
