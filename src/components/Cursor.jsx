import { useEffect, useRef } from 'react';

const COLOURS = ['var(--primary)', 'var(--tint-blush)', 'var(--tint-leaf)', 'var(--tint-sky)'];

// A lilac dot trails the pointer and opens into a ring over anything you can click.
// Inside the hero it leaves small shapes behind the text. The normal cursor always stays visible.
export default function Cursor() {
  const dot = useRef(null);
  const trail = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return undefined;

    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    const last = { x: 0, y: 0 };
    let frame = 0;
    let count = 0;
    let awake = false;

    const follow = () => {
      at.x += (target.x - at.x) * 0.2;
      at.y += (target.y - at.y) * 0.2;
      dot.current.style.transform = `translate(${at.x}px, ${at.y}px)`;
      const settled = Math.hypot(target.x - at.x, target.y - at.y) < 0.2;
      frame = settled ? 0 : requestAnimationFrame(follow);
    };

    const drop = (x, y) => {
      const shape = document.createElement('i');
      const size = 14 + (count % 3) * 9;
      shape.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${COLOURS[count % COLOURS.length]};border-radius:${count % 2 ? '50%' : '5px'};--turn:${count % 2 ? 90 : -90}deg`;
      shape.addEventListener('animationend', () => shape.remove());
      trail.current.append(shape);
      count += 1;
    };

    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!awake) {
        Object.assign(at, target);
        Object.assign(last, target);
        awake = true;
      }
      dot.current.classList.add('on');
      dot.current.classList.toggle('open', Boolean(e.target.closest?.('a, button, label')));
      if (!frame) frame = requestAnimationFrame(follow);
      if (e.target.closest?.('.hero') && Math.hypot(e.clientX - last.x, e.clientY - last.y) > 46) {
        drop(e.clientX, e.clientY);
        Object.assign(last, target);
      }
    };
    const leave = () => dot.current?.classList.remove('on');

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={trail} className="cursor cursor-trail" aria-hidden="true" />
      <div className="cursor" aria-hidden="true">
        <span ref={dot}><b /></span>
      </div>
    </>
  );
}
