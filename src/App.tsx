import type { ComponentType } from 'react'
import lottieReact from 'lottie-react'
import './App.css'
import comingSoonAnimation from './assets/coming-soon-lottie.json'

const launchHighlights = [
  'Brend strategiyasi',
  'Rəqəmsal məhsullar',
  'Yaradıcı kampaniyalar',
]

const Lottie = (
  'default' in lottieReact && typeof lottieReact.default === 'function'
    ? lottieReact.default
    : lottieReact
) as unknown as ComponentType<{
  animationData: unknown
  autoplay?: boolean
  className?: string
  loop?: boolean
}>

function App() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />

      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Wedoo</span>
          <h1>
            Yeni təcrübə
            <br />
            çox yaxında burada olacaq
          </h1>
          <p className="lead">
            Wedoo üçün daha sürətli, daha aydın və daha iddialı bir rəqəmsal
            təqdimat hazırlayırıq. Tezliklə yayındayıq.
          </p>

          <div className="cta-row">
            <a className="primary-cta" href="mailto:hello@wedoo.az">
              Bizimlə əlaqə
            </a>
            <p className="availability">Sorğular üçün: hello@wedoo.az</p>
          </div>

          <ul className="highlight-list" aria-label="Wedoo focus areas">
            {launchHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="status-pill">
              <span className="status-dot" />
              Launching soon
            </div>
            <Lottie
              animationData={comingSoonAnimation}
              loop
              autoplay
              className="lottie-scene"
            />
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
