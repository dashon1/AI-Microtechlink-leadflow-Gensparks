
import Image from "next/image"
import LeadForm from "./components/lead-form"
import ShaderBackground from "./components/shader-background"
import IlluminatedHero from "./components/illuminated-hero"
import { ContainerScroll } from "@/components/ui/container-scroll"
import { GlitchText } from "@/components/ui/glitch-text"

export default function Home() {
  return (
    <div className="wrap">
      {/* Hero Section - Full Page */}
      <header className="hero hero-fullpage">
        <ShaderBackground />
        <IlluminatedHero>
          <div className="container hero-content">
            <div className="hero-center">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
                <div className="logo-wrapper">
                  <Image 
                    src="/standing-on-business-logo.png" 
                    alt="Standing on Business Logo"
                    width={380}
                    height={532}
                    className="logo"
                    style={{ marginBottom: '0' }}
                    priority
                  />
                </div>
              </div>
              <h1>AI Consulting — Get Your Free AI Implementation Roadmap</h1>
              <p className="lead">
                Tell us about your process or problem. We'll analyze it and email you a 
                polished roadmap within 3–5 minutes, plus a clear next step to book a call.
              </p>
            </div>
          </div>
        </IlluminatedHero>
      </header>

      {/* Benefits Section - Full Page */}
      <section className="benefits-section">
        <div className="container">
          <div className="benefits-grid">
            <div className="card glow-card">
              <div className="card-icon">⚡</div>
              <h3>Actionable, Fast</h3>
              <p>
                Concise phases A–C with quick wins, scalable plan, and long-term ideas.
              </p>
            </div>
            <div className="card glow-card">
              <div className="card-icon">📊</div>
              <h3>Quality You Can Skim</h3>
              <p>
                Readable structure and ROI table—no fluff, just decisions.
              </p>
            </div>
            <div className="card glow-card">
              <div className="card-icon">🎯</div>
              <h3>Frictionless</h3>
              <p>
                Simple form, then your roadmap lands in your inbox in minutes.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Form Section with Scroll Animation */}
      <ContainerScroll
        titleComponent={
          <div className="scroll-title">
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg md:text-xl text-center text-gray-600 dark:text-gray-400">
              Fill out the form below to receive your free AI implementation roadmap
            </p>
          </div>
        }
      >
        <div className="form-container-scroll">
          <LeadForm />
        </div>
      </ContainerScroll>
      
      <div className="divider"></div>
      <footer className="footer-glitch">
        <span className="footer-text">Prefer to talk it through?{" "}</span>
        <GlitchText
          text="Book a discovery call"
          textClassName="text-2xl md:text-3xl"
          colors={{
            red: "#7ec8ff",
            green: "#54a6ff",
            blue: "#2979ff"
          }}
        />
        <a 
          className="cta-overlay" 
          href="https://calendly.com/aimicrotechlink/30min" 
          target="_blank" 
          rel="noopener"
          aria-label="Book a discovery call"
        >
          <span className="sr-only">Book a discovery call</span>
        </a>
      </footer>
    </div>
  )
}
