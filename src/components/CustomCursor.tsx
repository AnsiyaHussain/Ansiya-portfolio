import React, { useEffect, useState, useRef } from 'react'

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [trail, setTrail] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const trailRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseMoveEvent) => {
      const { clientX: x, clientY: y } = e
      setPosition({ x, y })
      
      // Update global CSS variables for spotlight glows
      document.documentElement.style.setProperty('--mouse-x', `${x}px`)
      document.documentElement.style.setProperty('--mouse-y', `${y}px`)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.closest('.interactive-card') ||
        target.classList.contains('clickable')
      ) {
        setHovered(true)
      } else {
        setHovered(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  // Smooth trail interpolation
  useEffect(() => {
    let animationFrameId: number

    const updateTrail = () => {
      const dx = position.x - trailRef.current.x
      const dy = position.y - trailRef.current.y
      
      // Interpolate 15% closer to target position per frame
      trailRef.current.x += dx * 0.15
      trailRef.current.y += dy * 0.15
      
      setTrail({ x: trailRef.current.x, y: trailRef.current.y })
      
      animationFrameId = requestAnimationFrame(updateTrail)
    }

    animationFrameId = requestAnimationFrame(updateTrail)
    return () => cancelAnimationFrame(animationFrameId)
  }, [position])

  return (
    <>
      {/* Glow Follower Circle */}
      <div
        className="custom-cursor hidden md:block"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          width: hovered ? '40px' : '20px',
          height: hovered ? '40px' : '20px',
          borderColor: hovered ? 'rgba(6, 182, 212, 0.8)' : 'rgba(168, 85, 247, 0.5)',
          backgroundColor: hovered ? 'rgba(6, 182, 212, 0.05)' : 'rgba(168, 85, 247, 0.05)',
        }}
      />
      {/* Inner Point */}
      <div
        className="custom-cursor-inner hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          backgroundColor: hovered ? '#a855f7' : '#06b6d4',
        }}
      />
    </>
  )
}
type MouseMoveEvent = MouseEvent
