import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';


export function CodexDotCircle({ active }) {
  const circleRef = useRef()

  useEffect(() => {
    gsap.to(circleRef.current, {
      fillOpacity: active ? 1 : 0,
      ease: 'power2'
    })
  }, [active])

  return (
    <svg
      width="1.5em"
      height="1.5em"
      viewBox="0 0 24 24"
      className="dot-circle text-carousel-text"
    >
      <circle
        ref={circleRef}
        cx={12}
        cy={12}
        r={4}
        stroke="currentColor"
        fill="currentColor"
        fillOpacity={active ? 1 : 0}
      />
    </svg>
  )
}
export default CodexDotCircle