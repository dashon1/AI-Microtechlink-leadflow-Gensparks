import Link from "next/link"

export default function Confirmation() {
  // Get booking URL from environment variable or use default placeholder
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || 'https://cal.com/your-username/consultation'
  return (
    <div style={{
      margin: 0,
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, Liberation Sans, sans-serif',
      background: '#f7fbff',
      color: '#0b2239',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '100dvh',
      padding: '40px 20px'
    }}>
      <div style={{
        background: '#fff',
        border: '1px solid rgba(126, 200, 255, 0.35)',
        borderRadius: '14px',
        boxShadow: '0 10px 30px rgba(11, 34, 57, 0.08)',
        maxWidth: '720px',
        width: '100%',
        padding: '32px',
        textAlign: 'center',
        marginBottom: '32px'
      }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '16px' }}>
          Thanks — we&apos;ve got it
        </h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '24px' }}>
          Expect your AI Implementation Roadmap in your inbox in about 3–5 minutes.
        </p>
        <Link 
          href="/" 
          style={{
            display: 'inline-block',
            padding: '10px 24px',
            borderRadius: '999px',
            background: 'linear-gradient(180deg, #8fd3ff, #63b7ff)',
            color: '#062037',
            textDecoration: 'none',
            fontWeight: '800',
            boxShadow: '0 8px 20px rgba(126, 200, 255, 0.4)',
            transition: 'transform 0.2s'
          }}
        >
          Back to home
        </Link>
      </div>

      {/* Book a Call Section */}
      <div style={{
        background: 'linear-gradient(135deg, #0b2239 0%, #1a3a5c 100%)',
        border: '2px solid rgba(126, 200, 255, 0.4)',
        borderRadius: '14px',
        boxShadow: '0 20px 40px rgba(11, 34, 57, 0.2)',
        maxWidth: '720px',
        width: '100%',
        padding: '40px',
        textAlign: 'center',
        color: '#fff'
      }}>
        <h2 style={{ 
          fontSize: '1.8rem', 
          fontWeight: '700', 
          marginBottom: '16px',
          background: 'linear-gradient(to right, #8fd3ff, #63b7ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Ready to Get Started?
        </h2>
        <p style={{ 
          fontSize: '1.1rem', 
          marginBottom: '24px',
          color: '#e0f2ff',
          lineHeight: '1.6'
        }}>
          Schedule a free consultation call to discuss your AI Implementation Roadmap 
          and get a personalized walkthrough of solutions for your county.
        </p>

        {/* What You'll Get */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '10px',
          padding: '24px',
          marginBottom: '32px',
          textAlign: 'left'
        }}>
          <h3 style={{ 
            fontSize: '1.2rem', 
            fontWeight: '600', 
            marginBottom: '16px',
            color: '#8fd3ff'
          }}>
            During Your Call:
          </h3>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0,
            margin: 0 
          }}>
            <li style={{ 
              marginBottom: '12px',
              paddingLeft: '28px',
              position: 'relative',
              color: '#e0f2ff'
            }}>
              <span style={{ 
                position: 'absolute', 
                left: 0,
                color: '#63b7ff',
                fontWeight: '800'
              }}>✓</span>
              Detailed walkthrough of your AI Implementation Roadmap
            </li>
            <li style={{ 
              marginBottom: '12px',
              paddingLeft: '28px',
              position: 'relative',
              color: '#e0f2ff'
            }}>
              <span style={{ 
                position: 'absolute', 
                left: 0,
                color: '#63b7ff',
                fontWeight: '800'
              }}>✓</span>
              County-specific solutions and recommendations
            </li>
            <li style={{ 
              marginBottom: '12px',
              paddingLeft: '28px',
              position: 'relative',
              color: '#e0f2ff'
            }}>
              <span style={{ 
                position: 'absolute', 
                left: 0,
                color: '#63b7ff',
                fontWeight: '800'
              }}>✓</span>
              Implementation timeline and resource requirements
            </li>
            <li style={{ 
              marginBottom: '12px',
              paddingLeft: '28px',
              position: 'relative',
              color: '#e0f2ff'
            }}>
              <span style={{ 
                position: 'absolute', 
                left: 0,
                color: '#63b7ff',
                fontWeight: '800'
              }}>✓</span>
              Q&A session to address your specific concerns
            </li>
          </ul>
        </div>

        {/* CTA Button */}
        <a 
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '16px 48px',
            borderRadius: '999px',
            background: 'linear-gradient(180deg, #8fd3ff, #63b7ff)',
            color: '#062037',
            textDecoration: 'none',
            fontWeight: '800',
            fontSize: '1.1rem',
            boxShadow: '0 12px 30px rgba(126, 200, 255, 0.5)',
            transition: 'all 0.3s',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          📅 Book Your Free Consultation Call
        </a>
        
        <p style={{ 
          marginTop: '20px',
          fontSize: '0.9rem',
          color: '#b0d9ff'
        }}>
          30-minute call • No commitment required • Free consultation
        </p>
      </div>
    </div>
  )
}
