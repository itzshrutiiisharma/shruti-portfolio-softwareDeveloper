import { useState, useEffect } from "react";
import { useScrollY } from "../hooks/useAnimations";
import { links } from "../data/index.js";

const NAV = ["Home","About","Projects","Skills","Contact"];

/* ── Summary Modal ── */
function SummaryModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <>
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(6,6,14,0.82)",backdropFilter:"blur(8px)",zIndex:3000}}/>
      <div style={{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"min(600px,92vw)",maxHeight:"85vh",overflowY:"auto",background:"var(--bg-card2)",border:"1px solid var(--border)",borderRadius:20,zIndex:3001,padding:"0 40px 40px",boxShadow:"0 40px 80px rgba(0,0,0,0.7)"}}>
        <div style={{height:3,background:"linear-gradient(90deg,var(--accent2),var(--accent),var(--accent3))",borderRadius:"20px 20px 0 0",margin:"0 -40px 32px"}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
          <div>
            <h2 style={{fontFamily:"var(--font-hero)",fontSize:"2.2rem",letterSpacing:"0.04em",color:"var(--white)",textTransform:"uppercase"}}>Short Summary</h2>
            <p style={{fontFamily:"var(--font-mono)",fontSize:"0.58rem",letterSpacing:"0.2em",color:"var(--accent)",textTransform:"uppercase",marginTop:4}}>Shruti Sharma · Full Stack Developer</p>
          </div>
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.05)",border:"1px solid var(--gray-800)",borderRadius:8,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",color:"var(--gray-300)",cursor:"pointer",fontSize:"1rem",flexShrink:0,marginTop:4}}>✕</button>
        </div>
        <p style={{fontSize:"0.95rem",color:"var(--gray-100)",lineHeight:1.9,marginBottom:28}}>
          Software Developer skilled in the <span style={{color:"var(--accent)"}}>MERN stack</span> with hands-on internship experience at <span style={{color:"var(--accent2)"}}>Almmo Consultancy Group</span>. I build fast, scalable full-stack applications with a focus on clean code, real-time problem solving, and seamless UI experiences.
        </p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:28}}>
          {[["⚡ Frontend","React.js, Next.js, TypeScript, Tailwind"],["🔧 Backend","Node.js, Express.js, REST APIs, Socket.io"],["🗄️ Database","MongoDB, MySQL, Redis, Firebase"],["🛠️ Tools","Git, Docker, Postman, Figma, Vercel"]].map(([t,v])=>(
            <div key={t} style={{background:"var(--bg-card)",border:"1px solid var(--gray-800)",borderRadius:10,padding:"14px 16px"}}>
              <div style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",color:"var(--accent)",letterSpacing:"0.1em",marginBottom:6}}>{t}</div>
              <div style={{fontSize:"0.82rem",color:"var(--gray-300)",lineHeight:1.5}}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{background:"rgba(200,169,110,0.06)",border:"1px solid var(--border)",borderRadius:12,padding:"16px 20px",marginBottom:24}}>
          <div style={{fontFamily:"var(--font-mono)",fontSize:"0.58rem",color:"var(--accent)",letterSpacing:"0.18em",textTransform:"uppercase",marginBottom:10}}>Recent Experience</div>
          <div style={{fontFamily:"var(--font-body)",fontSize:"0.92rem",fontWeight:600,color:"var(--white)",marginBottom:4}}>Software Developer Intern</div>
          <div style={{fontFamily:"var(--font-mono)",fontSize:"0.68rem",color:"var(--accent2)",marginBottom:6}}>Almmo Consultancy Group · Jul – Aug 2025</div>
          <p style={{fontSize:"0.84rem",color:"var(--gray-300)",lineHeight:1.7}}>Frontend & backend development, API integrations, real-time problem solving, and feature implementation for internal platforms.</p>
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {[["500+ LeetCode","var(--accent)"],["20+ Projects","var(--accent2)"],["Internship Certified","var(--accent3)"],["Available Now","#4ade80"]].map(([l,c])=>(
            <span key={l} style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",letterSpacing:"0.1em",color:c,border:`1px solid ${c}44`,padding:"5px 14px",borderRadius:100,background:`${c}11`}}>{l}</span>
          ))}
        </div>
      </div>
    </>
  );
}

export default function Navbar() {
  const y = useScrollY();
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const scrolled = y > 60;

  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior:"smooth" });
    setActive(id); setOpen(false);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1));
      }), { threshold: 0.4 }
    );
    NAV.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:1000,
        padding: scrolled ? "12px 0" : "16px 0",
        background: scrolled ? "rgba(6,6,14,0.9)" : "rgba(6,6,14,0.25)",
        borderBottom: scrolled ? "1px solid rgba(200,169,110,0.1)" : "1px solid transparent",
        backdropFilter:"blur(22px)",
        transition:"all 0.4s ease",
      }}>
        <div className="container" style={{display:"flex",alignItems:"center",gap:8}}>

          {/* LEFT — logo in Cormorant Garamond italic */}
          <button onClick={() => go("Home")} style={{background:"none",border:"none",cursor:"pointer",flexShrink:0,marginRight:20}}>
            <span style={{fontFamily:"var(--font-display)",fontStyle:"italic",fontWeight:900,fontSize:"2.0rem",color:"var(--white)",letterSpacing:"0.03em",whiteSpace:"nowrap"}}>
              Shruti <span style={{color:"var(--accent)"}}>Sharma</span>
            </span>
          </button>

          {/* CENTER — tabs in Outfit (clean modern) */}
          <ul style={{display:"flex",gap:0,listStyle:"none",margin:"0 auto",alignItems:"center"}} className="desktop-nav">
            {NAV.map(item => (
              <li key={item}>
                <button onClick={() => go(item)} style={{
                  background:"none",border:"none",cursor:"pointer",
                  fontFamily:"'Outfit', sans-serif",
                  fontSize:"1rem",
                  fontWeight: active===item ? 500 : 400,
                  letterSpacing:"0.04em",
                  padding:"8px 16px",
                  color: active===item ? "var(--white)" : "rgba(200,190,175,0.65)",
                  borderBottom: active===item ? "1.5px solid var(--accent)" : "1.5px solid transparent",
                  transition:"all 0.2s",
                  paddingBottom:"8px",
                }}
                onMouseEnter={e=>{ if(active!==item) e.currentTarget.style.color="rgba(240,236,228,0.9)"; }}
                onMouseLeave={e=>{ if(active!==item) e.currentTarget.style.color="rgba(200,190,175,0.65)"; }}
                >{item}</button>
              </li>
            ))}
          </ul>

          {/* RIGHT — Resume + Summary */}
          <div style={{display:"flex",alignItems:"center",gap:10,marginLeft:20}} className="desktop-right">
            <a href={links.resume} target="_blank" rel="noreferrer" style={{fontFamily:"var(--font-mono)",fontSize:"0.65rem",letterSpacing:"0.12em",border:"1px solid var(--accent)",color:"var(--accent)",padding:"7px 16px",borderRadius:4,transition:"all 0.2s",whiteSpace:"nowrap",display:"inline-block"}}
            onMouseEnter={e=>{e.currentTarget.style.background="var(--accent)";e.currentTarget.style.color="var(--bg-deep)"}}
            onMouseLeave={e=>{e.currentTarget.style.background="none";e.currentTarget.style.color="var(--accent)"}}
            >Resume ↗</a>

            <button onClick={() => setSummaryOpen(true)} style={{background:"linear-gradient(135deg,var(--accent2),#9b8ff9)",color:"var(--white)",border:"none",padding:"7px 16px",borderRadius:4,fontFamily:"var(--font-mono)",fontSize:"0.65rem",letterSpacing:"0.1em",cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:6}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow="0 6px 20px rgba(124,106,247,0.4)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}
            >Get the SUMMARY</button>
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="hamburger-btn" style={{background:"none",border:"none",marginLeft:"auto",display:"none",flexDirection:"column",gap:5,padding:4,cursor:"pointer"}}>
            {[0,1,2].map(i => (
              <span key={i} style={{display:"block",width:22,height:1.5,background:"var(--white)",transition:"all 0.3s",
                transform:open?(i===0?"translateY(6.5px) rotate(45deg)":i===2?"translateY(-6.5px) rotate(-45deg)":"scaleX(0)"):"none",
                opacity:open&&i===1?0:1}}/>
            ))}
          </button>
        </div>

        {/* Mobile fullscreen menu */}
        {open && (
          <div style={{position:"fixed",inset:0,background:"var(--bg-deep)",zIndex:999,display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",padding:"80px 40px",gap:6}}>
            {NAV.map((item,i) => (
              <button key={item} onClick={() => go(item)} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"var(--font-hero)",fontSize:"clamp(2.5rem,9vw,4.5rem)",letterSpacing:"0.04em",textTransform:"uppercase",color: active===item ? "var(--accent)" : "var(--white)",animation:`fadeUp 0.4s ${i*0.07}s both`}}>{item}</button>
            ))}
            <div style={{display:"flex",gap:12,marginTop:32,flexWrap:"wrap"}}>
              <a href={links.resume} style={{fontFamily:"var(--font-mono)",fontSize:"0.7rem",color:"var(--accent)",border:"1px solid var(--accent)",padding:"8px 20px",borderRadius:4}}>Resume ↗</a>
              <button onClick={() => { setSummaryOpen(true); setOpen(false); }} style={{fontFamily:"var(--font-mono)",fontSize:"0.7rem",color:"var(--white)",background:"var(--accent2)",border:"none",padding:"8px 20px",borderRadius:4,cursor:"pointer"}}>Get the Summary</button>
            </div>
          </div>
        )}
      </nav>

      {summaryOpen && <SummaryModal onClose={() => setSummaryOpen(false)} />}

      <style>{`
        .desktop-nav { display: flex !important; }
        .desktop-right { display: flex !important; }
        .hamburger-btn { display: none !important; }
        @media(max-width: 900px) {
          .desktop-nav { display: none !important; }
          .desktop-right { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
