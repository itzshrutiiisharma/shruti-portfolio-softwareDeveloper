import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { projects } from "../data/index.js";

const CATS = ["All","Full Stack","E-Commerce","Productivity","Developer Tool","Backend","API Integration"];

export default function Projects() {
  const [ref, inView] = useInView(0.05);
  const [filter, setFilter] = useState("All");
  const filtered = filter==="All" ? projects : projects.filter(p => p.category===filter);
  const c = (d="") => `reveal${inView?" visible":""} ${d}`;

  return (
    <section id="projects" ref={ref} style={{padding:"130px 0",position:"relative",overflow:"hidden"}}>
      {/* Section unique gradient — deep teal/emerald */}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(160deg,#06080e 0%,#080f14 30%,#06100f 65%,#07080e 100%)"}}/>
      <div style={{position:"absolute",top:"5%",right:"-5%",width:"40vw",height:"40vw",maxWidth:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(79,209,197,0.07) 0%,transparent 65%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"0%",left:"5%",width:"35vw",height:"35vw",maxWidth:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(200,169,110,0.05) 0%,transparent 65%)",pointerEvents:"none"}}/>

      <div className="container" style={{position:"relative",zIndex:1}}>
        <div className={c()} style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:24,marginBottom:40}}>
          <div>
            <div className="section-label" style={{color:"var(--accent3)"}}>
              <span style={{background:"var(--accent3)"}}/>Projects
            </div>
            <h2 style={{fontFamily:"var(--font-hero)",fontSize:"clamp(2.8rem,7vw,6.5rem)",lineHeight:0.9,letterSpacing:"0.03em",textTransform:"uppercase",color:"var(--white)"}}>
              Things I've<br/>
              <span style={{background:"linear-gradient(135deg,var(--accent3),var(--accent))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Built</span>
            </h2>
          </div>
          <p style={{fontSize:"0.86rem",color:"var(--gray-500)",lineHeight:1.7,maxWidth:240,textAlign:"right"}}>Personal & professional projects.</p>
        </div>

        <div className={c("d2")} style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:48}}>
          {CATS.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{
              background: filter===cat ? "rgba(79,209,197,0.1)" : "none",
              border:`1px solid ${filter===cat ? "var(--accent3)" : "var(--gray-700)"}`,
              color: filter===cat ? "var(--accent3)" : "var(--gray-500)",
              fontFamily:"var(--font-mono)",fontSize:"0.65rem",letterSpacing:"0.1em",
              padding:"6px 16px",borderRadius:100,transition:"all 0.2s",cursor:"pointer",
            }}>{cat}</button>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}} className="proj-grid">
          {filtered.map((p,i) => <ProjectCard key={p.id} p={p} delay={0.08+i*0.07} inView={inView}/>)}
        </div>
      </div>
      <style>{`
        @media(max-width:1050px){.proj-grid{grid-template-columns:repeat(2,1fr) !important}}
        @media(max-width:620px){.proj-grid{grid-template-columns:1fr !important}}
      `}</style>
    </section>
  );
}

function ProjectCard({ p, delay, inView }) {
  const [hov, setHov] = useState(false);
  return (
    <div className={`reveal${inView?" visible":""}`} style={{transitionDelay:`${delay}s`}}>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
        background: hov ? "var(--bg-card2)" : "var(--bg-card)",
        border:`1px solid ${hov ? "rgba(79,209,197,0.25)" : "var(--gray-800)"}`,
        borderRadius:14,padding:28,display:"flex",flexDirection:"column",height:"100%",
        transform: hov ? "translateY(-5px)" : "none",
        boxShadow: hov ? "0 24px 48px rgba(0,0,0,0.5)" : "none",
        transition:"all 0.3s var(--ease)",position:"relative",overflow:"hidden",
      }}>
        {hov && <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(79,209,197,0.03) 0%,transparent 50%)",pointerEvents:"none"}}/>}
        {p.featured && <div style={{position:"absolute",top:14,right:14,fontFamily:"var(--font-mono)",fontSize:"0.55rem",letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--bg-deep)",background:"linear-gradient(135deg,var(--accent3),var(--accent))",padding:"3px 10px",borderRadius:100}}>Featured</div>}

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div>
            <div style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--accent3)",marginBottom:2}}>{p.category}</div>
            <div style={{fontFamily:"var(--font-mono)",fontSize:"0.58rem",color:"var(--gray-500)"}}>{p.year}</div>
          </div>
          <div style={{fontSize:"1.3rem",color: hov ? "var(--accent3)" : "var(--gray-700)",transition:"all 0.2s"}}>◈</div>
        </div>

        <h3 style={{fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"1.3rem",fontWeight:600,color:"var(--white)",marginBottom:10}}>{p.title}</h3>
        <p style={{fontSize:"0.84rem",color:"var(--gray-300)",lineHeight:1.75,marginBottom:18,flex:1}}>{p.description}</p>

        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:20}}>
          {p.tech.map(t => (
            <span key={t} style={{fontFamily:"var(--font-mono)",fontSize:"0.58rem",letterSpacing:"0.06em",color:"var(--gray-500)",background:"rgba(255,255,255,0.03)",border:"1px solid var(--gray-800)",padding:"3px 9px",borderRadius:4}}>{t}</span>
          ))}
        </div>

        <div style={{display:"flex",gap:18}}>
          {[["Code ↗",p.github],["Live ↗",p.live]].map(([label,url]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" style={{fontFamily:"var(--font-mono)",fontSize:"0.68rem",letterSpacing:"0.08em",color:"var(--gray-500)",transition:"color 0.2s"}}
            onMouseEnter={e=>e.currentTarget.style.color="var(--accent3)"}
            onMouseLeave={e=>e.currentTarget.style.color="var(--gray-500)"}
            >{label}</a>
          ))}
        </div>
      </div>
    </div>
  );
}
