import React, { useEffect, useRef } from 'react';

export default function CursorBlob() {
  const blobRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const blob = blobRef.current;
    if (!blob) return;

    let bx = window.innerWidth / 2;
    let by = window.innerHeight / 2;
    let tx = bx;
    let ty = by;
    let animationFrameId;

    const handleMouseMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animateBlob = () => {
      bx += (tx - bx) * 0.08;
      by += (ty - by) * 0.08;
      if (blob) {
        blob.style.transform = `translate(${bx}px, ${by}px) translate(-50%, -50%)`;
      }
      animationFrameId = requestAnimationFrame(animateBlob);
    };

    animateBlob();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <div id="blob" ref={blobRef} aria-hidden="true" />;
}
