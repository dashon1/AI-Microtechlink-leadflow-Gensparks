
'use client'

import { useEffect, useRef } from 'react'

export default function IlluminatedHero({ children }: { children: React.ReactNode }) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      const angleX = (y - centerY) / centerY
      const angleY = (centerX - x) / centerX
      
      hero.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`)
      hero.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`)
      hero.style.setProperty('--tilt-x', `${angleX * 2}deg`)
      hero.style.setProperty('--tilt-y', `${angleY * 2}deg`)
    }

    const handleMouseLeave = () => {
      hero.style.setProperty('--tilt-x', '0deg')
      hero.style.setProperty('--tilt-y', '0deg')
    }

    hero.addEventListener('mousemove', handleMouseMove)
    hero.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      hero.removeEventListener('mousemove', handleMouseMove)
      hero.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div ref={heroRef} className="illuminated-hero">
      {children}
    </div>
  )
}
