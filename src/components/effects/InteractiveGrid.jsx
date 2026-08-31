import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const InteractiveGrid = ({ colors }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    let animationFrameId
    
    const setSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setSize()
    window.addEventListener('resize', setSize)

    // Initial mouse off-screen or center
    let mouse = { 
      x: window.innerWidth / 2, 
      y: window.innerHeight / 2, 
      targetX: window.innerWidth / 2, 
      targetY: window.innerHeight / 2 
    }
    
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX
      mouse.targetY = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const gridSize = 80
    const subGridSize = 20

    const draw = () => {
      // Smooth interpolation for mouse position
      mouse.x += (mouse.targetX - mouse.x) * 0.15
      mouse.y += (mouse.targetY - mouse.y) * 0.15

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const primaryColor = colors.primary || '#1F4E63'
      const secondaryColor = colors.secondary || '#E0652F'

      ctx.lineWidth = 1

      // 1. Draw Faint Sub-grid
      ctx.beginPath()
      ctx.strokeStyle = `${primaryColor}08` // Very faint
      for(let x = 0; x <= canvas.width; x += subGridSize) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
      }
      for(let y = 0; y <= canvas.height; y += subGridSize) {
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
      }
      ctx.stroke()

      // 2. Draw Main Grid
      ctx.beginPath()
      ctx.strokeStyle = `${primaryColor}15` // Slightly stronger
      for(let x = 0; x <= canvas.width; x += gridSize) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
      }
      for(let y = 0; y <= canvas.height; y += gridSize) {
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
      }
      ctx.stroke()

      // 3. Glowing interaction near mouse
      const nearestX = Math.round(mouse.x / gridSize) * gridSize
      const nearestY = Math.round(mouse.y / gridSize) * gridSize
      
      // Draw Dashed Crosshair extending from mouse
      ctx.beginPath()
      ctx.strokeStyle = `${secondaryColor}80` // 50% opacity
      ctx.setLineDash([4, 6])
      ctx.moveTo(mouse.x, 0)
      ctx.lineTo(mouse.x, canvas.height)
      ctx.moveTo(0, mouse.y)
      ctx.lineTo(canvas.width, mouse.y)
      ctx.stroke()
      ctx.setLineDash([]) // reset dash

      // Highlight nearest grid intersection
      ctx.beginPath()
      ctx.fillStyle = `${primaryColor}`
      ctx.arc(nearestX, nearestY, 3, 0, Math.PI * 2)
      ctx.fill()
      
      ctx.beginPath()
      ctx.strokeStyle = `${secondaryColor}`
      ctx.lineWidth = 1.5
      ctx.arc(nearestX, nearestY, 10, 0, Math.PI * 2)
      ctx.stroke()
      ctx.lineWidth = 1 // reset line width

      // Connecting line from mouse to nearest intersection
      ctx.beginPath()
      ctx.strokeStyle = `${primaryColor}50`
      ctx.moveTo(mouse.x, mouse.y)
      ctx.lineTo(nearestX, nearestY)
      ctx.stroke()

      // Draw exact coordinates text
      ctx.font = '500 11px Inter, sans-serif'
      ctx.fillStyle = primaryColor
      ctx.fillText(`X: ${Math.round(mouse.x)} Y: ${Math.round(mouse.y)}`, mouse.x + 15, mouse.y - 15)

      // Draw measurement label on nearest grid intersection
      ctx.font = '500 9px Inter, sans-serif'
      ctx.fillStyle = secondaryColor
      ctx.fillText(`NODE_${nearestX/gridSize}_${nearestY/gridSize}`, nearestX + 10, nearestY + 15)

      animationFrameId = requestAnimationFrame(draw)
    }
    
    draw()

    return () => {
      window.removeEventListener('resize', setSize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [colors])

  return (
    <motion.canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none mix-blend-multiply"
      style={{ zIndex: 1 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: "easeOut" }}
    />
  )
}

export default InteractiveGrid
