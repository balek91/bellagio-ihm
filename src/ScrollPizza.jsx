import { useEffect, useId, useRef, useState } from 'react'

const size = 1254
const center = size / 2
const radius = 900
const sliceCount = 8
const slices = Array.from({ length: sliceCount }, (_, index) => {
  const start = -Math.PI / 2 + index * 2 * Math.PI / sliceCount
  const end = start + 2 * Math.PI / sliceCount
  const point = (angle) => `${center + radius * Math.cos(angle)} ${center + radius * Math.sin(angle)}`

  return {
    path: `M ${center} ${center} L ${point(start)} A ${radius} ${radius} 0 0 1 ${point(end)} Z`,
    angle: (start + end) / 2,
  }
})

export const getPageProgress = (scrollY, scrollHeight, viewportHeight) => {
  const scrollable = scrollHeight - viewportHeight
  return scrollable > 0 ? Math.max(0, Math.min(1, scrollY / scrollable)) : 0
}

export const getSliceDeparture = (progress, index) => Math.max(0, Math.min(1, progress * sliceCount - index))

export default function ScrollPizza({ image }) {
  const [progress, setProgress] = useState(0)
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pizzaRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setProgress(getPageProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const pizza = pizzaRef.current
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') {
        pizza.classList.remove('is-transparent')
        return
      }
      const bounds = pizza.getBoundingClientRect()
      pizza.classList.toggle(
        'is-transparent',
        event.clientX >= bounds.left && event.clientX <= bounds.right
          && event.clientY >= bounds.top && event.clientY <= bounds.bottom,
      )
    }
    const reset = () => pizza.classList.remove('is-transparent')
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [])

  return (
    <div className="scroll-pizza" ref={pizzaRef} aria-hidden="true">
      <svg viewBox={`0 0 ${size} ${size}`}>
        <defs>
          {slices.map((slice, index) => (
            <clipPath id={`${id}-slice-${index}`} clipPathUnits="userSpaceOnUse" key={index}>
              <path d={slice.path} />
            </clipPath>
          ))}
        </defs>
        {slices.map((slice, index) => {
          const departure = getSliceDeparture(progress, index)
          return (
            <g
              key={index}
              className="scroll-pizza-slice"
              style={{
                '--slice-opacity': 1 - departure,
                '--slice-x': `${Math.cos(slice.angle) * 140 * departure}px`,
                '--slice-y': `${-600 * departure}px`,
                '--slice-rotation': `${(index % 2 ? 1 : -1) * 25 * departure}deg`,
                '--slice-visible': departure === 1 ? 0 : 1,
              }}
            >
              <image href={image} width={size} height={size} clipPath={`url(#${id}-slice-${index})`} />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
