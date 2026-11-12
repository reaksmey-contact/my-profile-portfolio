/**
 * Ultra-smooth, hardware-accelerated 3D Card Tilt with Specular Glare
 * Supports mouse & touch with linear interpolation (lerp) easing.
 */

export interface TiltOptions {
  maxTilt?: number // Maximum tilt angle in degrees (default: 12)
  perspective?: number // Perspective value in px (default: 1000)
  scale?: number // Scale on hover (default: 1.02)
  speed?: number // Easing speed factor 0-1 (default: 0.12)
  glare?: boolean // Enable specular reflection glare (default: true)
  reverse?: boolean // Reverse tilt direction (default: false)
}

export function init3dTilt(element: HTMLElement, options: TiltOptions = {}) {
  const maxTilt = options.maxTilt ?? 12
  const perspective = options.perspective ?? 1000
  const scale = options.scale ?? 1.02
  const speed = options.speed ?? 0.12
  const glare = options.glare ?? true
  const reverse = options.reverse ? -1 : 1

  let isHovered = false
  let targetRotX = 0
  let targetRotY = 0
  let currentRotX = 0
  let currentRotY = 0
  let currentScale = 1
  let targetScale = 1
  let animationFrameId: number | null = null

  // Ensure base styling
  element.style.transformStyle = 'preserve-3d'
  element.style.perspective = `${perspective}px`
  element.style.willChange = 'transform'

  // Create glare element if requested and not already present
  let glareEl: HTMLElement | null = null
  if (glare) {
    glareEl = element.querySelector('.tilt-glare') as HTMLElement
    if (!glareEl) {
      glareEl = document.createElement('div')
      glareEl.className = 'tilt-glare'
      glareEl.style.position = 'absolute'
      glareEl.style.inset = '0'
      glareEl.style.pointerEvents = 'none'
      glareEl.style.borderRadius = 'inherit'
      glareEl.style.zIndex = '10'
      glareEl.style.opacity = '0'
      glareEl.style.transition = 'opacity 0.3s ease'
      glareEl.style.background =
        'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 65%)'
      glareEl.style.mixBlendMode = 'overlay'
      element.appendChild(glareEl)
    }
  }

  const update = () => {
    // Lerp towards target
    currentRotX += (targetRotX - currentRotX) * speed
    currentRotY += (targetRotY - currentRotY) * speed
    currentScale += (targetScale - currentScale) * speed

    // Apply 3D transform
    element.style.transform = `perspective(${perspective}px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) scale3d(${currentScale.toFixed(3)}, ${currentScale.toFixed(3)}, ${currentScale.toFixed(3)})`

    // Keep running if still moving or hovered
    const moving =
      Math.abs(targetRotX - currentRotX) > 0.05 ||
      Math.abs(targetRotY - currentRotY) > 0.05 ||
      Math.abs(targetScale - currentScale) > 0.005

    if (isHovered || moving) {
      animationFrameId = requestAnimationFrame(update)
    } else {
      element.style.transform = ''
      animationFrameId = null
    }
  }

  const onPointerMove = (e: PointerEvent) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Normalized from -1 to 1
    const normX = (x / rect.width) * 2 - 1
    const normY = (y / rect.height) * 2 - 1

    targetRotY = normX * maxTilt * reverse
    targetRotX = -normY * maxTilt * reverse
    targetScale = scale

    if (glareEl) {
      glareEl.style.opacity = '1'
      glareEl.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 60%)`
    }

    if (!animationFrameId) {
      animationFrameId = requestAnimationFrame(update)
    }
  }

  const onPointerEnter = () => {
    isHovered = true
    if (!animationFrameId) {
      animationFrameId = requestAnimationFrame(update)
    }
  }

  const onPointerLeave = () => {
    isHovered = false
    targetRotX = 0
    targetRotY = 0
    targetScale = 1
    if (glareEl) {
      glareEl.style.opacity = '0'
    }
  }

  element.addEventListener('pointerenter', onPointerEnter)
  element.addEventListener('pointermove', onPointerMove)
  element.addEventListener('pointerleave', onPointerLeave)

  // Return cleanup function
  return () => {
    element.removeEventListener('pointerenter', onPointerEnter)
    element.removeEventListener('pointermove', onPointerMove)
    element.removeEventListener('pointerleave', onPointerLeave)
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId)
    }
    if (glareEl && glareEl.parentElement === element) {
      element.removeChild(glareEl)
    }
  }
}

