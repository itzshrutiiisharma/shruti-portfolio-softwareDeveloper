import { useEffect } from "react";
import { experience, leetcode, dsa, stats } from "../data/index.js";

export default function SidePanel({ open, onClose }) {
  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position:"fixed",inset:0,background:"rgba(6,6,14,0.7)",backdropFilter:"blur(6px)",
        zIndex:2000,opacity: open ? 1 : 0,pointerEvents: open ? "auto" : "none",
        transition:"opacity 0.35s ease",
      }}/>

      {/* Panel */}
      <div style={{
        position:"fixed",top:0,right:0,bottom:0,
        width:"min(520px,95vw)",
        background:"linear-gradient(180deg,var(--bg-card2) 0%,var(--bg-mid) 100%)",
        borderLeft:"1px solid var(--border)",
        zIndex:2001,overflowY:"auto",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition:"transform 0.45s cubic-bezier(0.16,1,0.3,1)",
        boxShadow:"-20px 0 60px rgba(0,0,0,0.6)",
      }}>
        {/* Top accent line */}
        <div style={{height:3,background:"linear-gradient(90deg,var(--accent2),var(--accent),var(--accent3))",flexShrink:0}}/>

        <div style={{padding:"28px 32px"}}>
          {/* Header */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:32}}>
            <div>
              <div style={{fontFamily:"var(--font-hero)",fontSize:"1.8rem",letterSpacing:"0.05em",color:"var(--white)",textTransform:"uppercase",lineHeight:1}}>Full Profile</div>
              <div style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",letterSpacing:"0.18em",color:"var(--accent)",textTransform:"uppercase",marginTop:4}}>Summary & Achievements</div>
            </div>
            <button onClick={onClose} style={{background:"rgba(255,255,255,0.05)",border:"1px solid var(--gray-800)",borderRadius:8,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",color:"var(--gray-300)",fontSize:"1.1rem",cursor:"pointer",transition:"all 0.2s"}}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(200,169,110,0.1)";e.currentTarget.style.borderColor="var(--accent)"}}
            onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.05)";e.currentTarget.style.borderColor="var(--gray-800)"}}
            >✕</button>
          </div>

          {/* Quick stats */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:32}}>
            {stats.map((s,i) => (
              <div key={i} style={{background:"var(--bg-card)",border:"1px solid var(--gray-800)",borderRadius:10,padding:"16px 18px"}}>
                <div style={{fontFamily:"var(--font-hero)",fontSize:"2rem",color:"var(--accent)",letterSpacing:"0.04em",lineHeight:1}}>{s.value}</div>
                <div style={{fontFamily:"var(--font-mono)",fontSize:"0.58rem",letterSpacing:"0.12em",color:"var(--gray-500)",textTransform:"uppercase",marginTop:4}}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* ── LeetCode ── */}
          <Section title="LeetCode Profile" color="var(--accent)">
            <a href={leetcode.url} target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:8,fontFamily:"var(--font-mono)",fontSize:"0.68rem",color:"var(--accent)",marginBottom:16,letterSpacing:"0.08em"}}
            onMouseEnter={e=>e.currentTarget.style.opacity="0.7"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}
            >↗ leetcode.com/{leetcode.username}</a>

            {/* Total solved big number */}
            <div style={{textAlign:"center",padding:"20px 0",borderRadius:12,background:"rgba(200,169,110,0.05)",border:"1px solid var(--border)",marginBottom:16}}>
              <div style={{fontFamily:"var(--font-hero)",fontSize:"4rem",color:"var(--accent)",letterSpacing:"0.05em",lineHeight:1}}>{leetcode.solved}+</div>
              <div style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",color:"var(--gray-500)",letterSpacing:"0.15em",textTransform:"uppercase",marginTop:6}}>Problems Solved</div>
            </div>

            {/* Easy / Medium / Hard */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:16}}>
              {[{l:"Easy",v:leetcode.easy,c:"#4ade80"},{l:"Medium",v:leetcode.medium,c:"var(--accent)"},{l:"Hard",v:leetcode.hard,c:"#f87171"}].map(x => (
                <div key={x.l} style={{background:"var(--bg-card)",border:`1px solid ${x.c}22`,borderRadius:8,padding:"12px 10px",textAlign:"center"}}>
                  <div style={{fontFamily:"var(--font-hero)",fontSize:"1.5rem",color:x.c,lineHeight:1}}>{x.v}</div>
                  <div style={{fontFamily:"var(--font-mono)",fontSize:"0.56rem",color:"var(--gray-500)",textTransform:"uppercase",letterSpacing:"0.12em",marginTop:4}}>{x.l}</div>
                </div>
              ))}
            </div>

            <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:"0.68rem",color:"var(--gray-300)",background:"var(--bg-card)",padding:"10px 14px",borderRadius:8,border:"1px solid var(--gray-800)"}}>
              <span>🔥 Streak: <b style={{color:"var(--accent)"}}>{leetcode.streak} days</b></span>
              <span>📊 Ranking: <b style={{color:"var(--accent2)"}}>{leetcode.ranking}</b></span>
            </div>
          </Section>

          {/* ── DSA Breakdown ── */}
          <Section title="DSA Topics" color="var(--accent2)">
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {dsa.map(d => (
                <div key={d.topic}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <span style={{fontFamily:"var(--font-body)",fontSize:"0.84rem",color:"var(--white)"}}>{d.topic}</span>
                    <span style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",color:"var(--gray-500)"}}>{d.solved}/{d.total}</span>
                  </div>
                  <div style={{height:5,background:"var(--gray-800)",borderRadius:10,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${Math.round(d.solved/d.total*100)}%`,background:"linear-gradient(90deg,var(--accent2),var(--accent))",borderRadius:10,transition:"width 1s var(--ease)"}}/>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Experience ── */}
          <Section title="Experience" color="var(--accent3)">
            <div style={{display:"flex",flexDirection:"column",gap:20}}>
              {experience.map((e,i) => (
                <div key={i} style={{background:"var(--bg-card)",border:"1px solid var(--gray-800)",borderRadius:12,padding:20,position:"relative",overflow:"hidden"}}>
                  {/* left accent */}
                  <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background: i===0 ? "linear-gradient(180deg,var(--accent),var(--accent2))" : "linear-gradient(180deg,var(--accent2),var(--accent3))"}}/>

                  <div style={{paddingLeft:8}}>
                    <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6,marginBottom:6}}>
                      <span style={{fontFamily:"var(--font-body)",fontSize:"0.95rem",fontWeight:600,color:"var(--white)"}}>{e.role}</span>
                      {e.certified && <span style={{fontFamily:"var(--font-mono)",fontSize:"0.55rem",letterSpacing:"0.1em",color:"var(--bg-deep)",background:"var(--accent)",padding:"2px 8px",borderRadius:100,height:"fit-content"}}>Certified ✓</span>}
                    </div>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:"0.68rem",color:"var(--accent)",marginBottom:4,letterSpacing:"0.06em"}}>{e.company}</div>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",color:"var(--gray-500)",marginBottom:10}}>{e.period} · {e.type}</div>
                    <p style={{fontSize:"0.84rem",color:"var(--gray-300)",lineHeight:1.7,marginBottom:12}}>{e.desc}</p>

                    {/* Highlights */}
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {e.highlights.map(h => (
                        <span key={h} style={{fontFamily:"var(--font-mono)",fontSize:"0.58rem",letterSpacing:"0.06em",color:"var(--gray-400)",background:"rgba(255,255,255,0.04)",border:"1px solid var(--gray-800)",padding:"3px 9px",borderRadius:4}}>{h}</span>
                      ))}
                    </div>

                    {e.certified && (
                      <div style={{marginTop:12,padding:"8px 12px",background:"rgba(200,169,110,0.06)",border:"1px solid var(--border)",borderRadius:8,fontFamily:"var(--font-mono)",fontSize:"0.6rem",color:"var(--gray-400)",lineHeight:1.6}}>
                        📜 Certified by: {e.certIssuer}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>

        </div>
      </div>
    </>
  );
}

function Section({ title, color, children }) {
  return (
    <div style={{marginBottom:32}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
        <div style={{width:3,height:18,background:color,borderRadius:2}}/>
        <span style={{fontFamily:"var(--font-mono)",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color}}>{title}</span>
      </div>
      {children}
    </div>
  );
}
