import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const isHover = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };

    const onEnter = () => { isHover.current = true; };
    const onLeave = () => { isHover.current = false; };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1;
      ring.current.y += (pos.current.y - ring.current.y) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
        const scale = isHover.current ? 1.8 : 1;
        ringRef.current.style.transform = `translate(-50%,-50%) scale(${scale})`;
        ringRef.current.style.borderColor = isHover.current ? "var(--accent)" : "rgba(200,169,110,0.5)";
        ringRef.current.style.background = isHover.current ? "rgba(200,169,110,0.06)" : "none";
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const interactives = document.querySelectorAll("a,button,input,textarea,[data-cursor]");
    interactives.forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(animate);

    // Hide default cursor
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div ref={dotRef} style={{
        position:"fixed",pointerEvents:"none",zIndex:99999,
        width:7,height:7,borderRadius:"50%",
        background:"var(--accent)",
        transform:"translate(-50%,-50%)",
        boxShadow:"0 0 10px rgba(200,169,110,0.8)",
        transition:"width 0.15s,height 0.15s",
      }}/>
      {/* Ring */}
      <div ref={ringRef} style={{
        position:"fixed",pointerEvents:"none",zIndex:99998,
        width:36,height:36,borderRadius:"50%",
        border:"1.5px solid rgba(200,169,110,0.5)",
        transform:"translate(-50%,-50%)",
        transition:"transform 0.3s var(--ease),border-color 0.3s,background 0.3s",
      }}/>
    </>
  );
}
