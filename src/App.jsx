import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import resumen from '../docs_lozlui/01_resumen_lozlui.md?raw'
import sqli from '../docs_lozlui/02_sqli_lozlui.md?raw'
import xss from '../docs_lozlui/03_xss_lozlui.md?raw'
import comandos from '../docs_lozlui/04_comandos_lozlui.md?raw'
import activos from '../docs_lozlui/05_activos_lozlui.md?raw'
import matriz from '../docs_lozlui/06_matriz_lozlui.md?raw'
import controles from '../docs_lozlui/07_controles_lozlui.md?raw'
import recuperacion from '../docs_lozlui/08_recuperacion_lozlui.md?raw'
import prompts from '../docs_lozlui/09_prompts_lozlui.md?raw'
import './App.css'

const slides = [
  {
    title: 'Resumen ejecutivo',
    excerpt: 'Una visión ligera y elegante de los hallazgos clave del informe.',
    content: resumen,
  },
  {
    title: 'SQL Injection',
    excerpt: 'Detecta riesgos de inyección SQL y presenta recomendaciones claras.',
    content: sqli,
  },
  {
    title: 'Cross-Site Scripting',
    excerpt: 'Expone los riesgos de XSS y cómo proteger tus formularios y páginas.',
    content: xss,
  },
  {
    title: 'Comandos críticos',
    excerpt: 'Lista de acciones y comandos que debes auditar con prioridad.',
    content: comandos,
  },
  {
    title: 'Activos relevantes',
    excerpt: 'Inventario de activos críticos para la auditoría y su contexto.',
    content: activos,
  },
  {
    title: 'Matriz de riesgos',
    excerpt: 'Una matriz que ayuda a priorizar hallazgos por impacto y probabilidad.',
    content: matriz,
  },
  {
    title: 'Controles recomendados',
    excerpt: 'Controles prácticos para mejorar la postura de seguridad.',
    content: controles,
  },
  {
    title: 'Recuperación',
    excerpt: 'Estrategias de recuperación y continuidad después de un incidente.',
    content: recuperacion,
  },
  {
    title: 'Prompts y conclusiones',
    excerpt: 'Cierre de la presentación con prompts útiles y próximos pasos.',
    content: prompts,
  },
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [transitioning, setTransitioning] = useState(true)

  useEffect(() => {
    setTransitioning(false)
    const timeout = window.setTimeout(() => setTransitioning(true), 40)
    return () => window.clearTimeout(timeout)
  }, [currentSlide])

  const slide = slides[currentSlide]

  return (
    <div className="presentation-root">
      <div className="presentation-shell">
        <header className="presentation-header">
          <div>
            <span className="presentation-tag">Resultados Auditoría Lozlui</span>
            <h1>Presentación interactiva</h1>
            <p className="presentation-intro">
              Una experiencia tipo canvas con transiciones suaves y colores pastel para cada documento clave.
            </p>
          </div>
          <div className="presentation-status">
            <span>{currentSlide + 1} / {slides.length}</span>
          </div>
        </header>

        <main className="presentation-card-wrapper">
          <section className={`presentation-card ${transitioning ? 'fade-in' : 'fade-out'}`}>
            <div className="presentation-badge">Diapositiva actual</div>
            <h2>{slide.title}</h2>
            <p className="slide-excerpt">{slide.excerpt}</p>
            <div className="slide-content-wrapper">
              <div className="slide-content">
                <ReactMarkdown
                  components={{
                    img: ({ node, ...props }) => (
                      <img className="markdown-image" alt={props.alt} {...props} />
                    ),
                  }}
                >
                  {slide.content}
                </ReactMarkdown>
              </div>
            </div>

            <div className="slide-actions">
              <div className="nav-buttons">
                <button className="button button-secondary" type="button" onClick={() => setCurrentSlide((value) => (value - 1 + slides.length) % slides.length)}>
                  Anterior
                </button>
                <button className="button button-secondary button-secondary--accent" type="button" onClick={() => setCurrentSlide((value) => (value + 1) % slides.length)}>
                  Siguiente
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
