import { useInView } from "../hooks/useAnimations";
import { personal, experience, links } from "../data/index.js";

export default function About() {
  const [ref, inView] = useInView(0.1);
  const c = (d="") => `reveal${inView?" visible":""} ${d}`;

  return (
    <section id="about" ref={ref} style={{padding:"130px 0",position:"relative",overflow:"hidden"}}>
      {/* Section unique gradient — deep violet/indigo */}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(160deg,#06060e 0%,#0c0a1e 35%,#0a0f20 65%,#080810 100%)"}}/>
      <div style={{position:"absolute",top:"-10%",right:"-5%",width:"50vw",height:"50vw",maxWidth:700,borderRadius:"50%",background:"radial-gradient(circle,rgba(124,106,247,0.09) 0%,transparent 65%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"-5%",left:"10%",width:"30vw",height:"30vw",maxWidth:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(200,169,110,0.06) 0%,transparent 65%)",pointerEvents:"none"}}/>

      <div className="container" style={{position:"relative",zIndex:1}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.1fr",gap:80,alignItems:"start"}} className="about-grid">
          {/* Left */}
          <div>
            <div className={`section-label ${c()}`}>About Me</div>
            <h2 className={c("d1")} style={{fontFamily:"var(--font-hero)",fontSize:"clamp(3rem,7vw,6rem)",lineHeight:0.92,letterSpacing:"0.03em",textTransform:"uppercase",marginBottom:48,color:"var(--white)"}}>
              Developer.<br/>
              Builder.<br/>
              <span style={{background:"linear-gradient(135deg,var(--accent2),var(--accent))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Solver.</span>
            </h2>

            <div className={c("d2")} style={{display:"flex",gap:20,alignItems:"center"}}>
              <div style={{position:"relative",flexShrink:0}}>
                <div style={{width:120,height:120,background:"linear-gradient(135deg,var(--bg-card2),var(--gray-900))",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid var(--border)"}}>
                  <span style={{fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"2rem",fontWeight:600,color:"var(--accent)"}}>SS</span>
                </div>
                <div style={{position:"absolute",inset:-8,border:"1px solid rgba(200,169,110,0.2)",borderRadius:22,pointerEvents:"none"}}/>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {[["Based in",personal.location],["Stack","MERN Stack"],["Status","● Available"]].map(([l,v]) => (
                  <div key={l}>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--gray-500)"}}>{l}</div>
                    <div style={{fontFamily:"var(--font-body)",fontSize:"0.9rem",fontWeight:500,color: l==="Status" ? "#4ade80" : "var(--white)"}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <p className={c("d2")} style={{fontSize:"1.05rem",color:"var(--gray-100)",lineHeight:1.9,marginBottom:20}}>{personal.bio}</p>
            <p className={c("d3")} style={{fontSize:"0.95rem",color:"var(--gray-300)",lineHeight:1.8,marginBottom:36}}>{personal.bio2}</p>

            <div className={c("d3")} style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:48}}>
              {[["GitHub",links.github],["LeetCode",links.leetcode],["LinkedIn",links.linkedin]].map(([name,url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" style={{fontFamily:"var(--font-mono)",fontSize:"0.68rem",letterSpacing:"0.1em",color:"var(--gray-300)",border:"1px solid var(--border)",padding:"7px 18px",borderRadius:100,transition:"all 0.2s",background:"rgba(200,169,110,0.04)"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--accent)";e.currentTarget.style.color="var(--accent)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.color="var(--gray-300)"}}
                >{name} ↗</a>
              ))}
            </div>

            <div className={c("d4")}>
              <div style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--accent2)",marginBottom:22}}>Experience</div>
              <div style={{borderLeft:"1px solid var(--border2)",paddingLeft:28}}>
                {experience.map((e,i) => (
                  <div key={i} style={{position:"relative",paddingBottom: i<experience.length-1 ? 28 : 0}}>
                    <div style={{position:"absolute",left:-33,top:7,width:10,height:10,border:"1.5px solid var(--accent2)",borderRadius:"50%",background:"var(--bg-deep)"}}/>
                    <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:4}}>
                      <span style={{fontFamily:"var(--font-body)",fontSize:"0.95rem",fontWeight:600,color:"var(--white)"}}>{e.role}</span>
                      <span style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",color:"var(--gray-500)"}}>{e.period}</span>
                    </div>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:"0.68rem",color:"var(--accent2)",marginBottom:8}}>{e.company}</div>
                    <p style={{fontSize:"0.86rem",color:"var(--gray-300)",lineHeight:1.7}}>{e.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.about-grid{grid-template-columns:1fr !important;gap:48px !important}}`}</style>
    </section>
  );
}
