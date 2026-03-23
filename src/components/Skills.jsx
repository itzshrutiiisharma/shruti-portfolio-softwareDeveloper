import { useInView } from "../hooks/useAnimations";
import { skills } from "../data/index.js";

const GROUPS = [
  { label:"Frontend",      key:"frontend", icon:"⬡", color:"var(--accent)"  },
  { label:"Backend",       key:"backend",  icon:"⬢", color:"var(--accent2)" },
  { label:"Database",      key:"database", icon:"◈", color:"var(--accent3)" },
  { label:"Tools & DevOps",key:"tools",    icon:"◎", color:"var(--accent4)" },
];

export default function Skills() {
  const [ref, inView] = useInView(0.1);
  const c = (d="") => `reveal${inView?" visible":""} ${d}`;

  return (
    <section id="skills" ref={ref} style={{padding:"130px 0",position:"relative",overflow:"hidden"}}>
      {/* Section unique gradient — rose/pink */}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(160deg,#090610 0%,#12080f 35%,#0d0615 65%,#08060f 100%)"}}/>
      <div style={{position:"absolute",top:"0%",left:"50%",transform:"translateX(-50%)",width:"60vw",height:"60vw",maxWidth:800,borderRadius:"50%",background:"radial-gradient(circle,rgba(244,114,182,0.06) 0%,transparent 65%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"-5%",right:"-5%",width:"35vw",height:"35vw",maxWidth:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(124,106,247,0.07) 0%,transparent 65%)",pointerEvents:"none"}}/>

      <div className="container" style={{position:"relative",zIndex:1}}>
        <div className={c()}>
          <div className="section-label" style={{color:"var(--accent4)"}}>Skills</div>
          <h2 style={{fontFamily:"var(--font-hero)",fontSize:"clamp(2.8rem,7vw,6.5rem)",lineHeight:0.9,letterSpacing:"0.03em",textTransform:"uppercase",marginBottom:60}}>
            My Tech{" "}
            <span style={{background:"linear-gradient(135deg,var(--accent4),var(--accent2))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Stack</span>
          </h2>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:24,marginBottom:36}} className="skills-grid">
          {GROUPS.map((g,gi) => (
            <div key={g.key} className={c()} style={{transitionDelay:`${0.1+gi*0.1}s`,background:"var(--bg-card)",border:"1px solid var(--gray-800)",borderRadius:16,padding:32,transition:"border-color 0.3s"}}
            onMouseEnter={e=>e.currentTarget.style.borderColor=`${g.color}44`}
            onMouseLeave={e=>e.currentTarget.style.borderColor="var(--gray-800)"}
            >
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:28}}>
                <span style={{fontSize:"1.1rem",color:g.color}}>{g.icon}</span>
                <span style={{fontFamily:"var(--font-mono)",fontSize:"0.65rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--gray-300)"}}>{g.label}</span>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {skills[g.key].map((sk,si) => (
                  <div key={sk.name}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
                      <span style={{fontFamily:"var(--font-body)",fontSize:"0.88rem",color:"var(--white)"}}>{sk.name}</span>
                      <span style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",color:"var(--gray-500)"}}>{sk.level}%</span>
                    </div>
                    <div style={{height:3,background:"var(--gray-800)",borderRadius:10,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:10,background:`linear-gradient(90deg,${g.color},rgba(200,169,110,0.4))`,width: inView ? `${sk.level}%` : "0%",transition:`width 1.3s ${0.3+gi*0.1+si*0.05}s cubic-bezier(0.16,1,0.3,1)`}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={c("d5")} style={{display:"flex",border:"1px solid var(--border)",borderRadius:14,overflow:"hidden",background:"var(--bg-card)"}}>
          <div style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--gray-500)",padding:"18px 24px",borderRight:"1px solid var(--border)",display:"flex",alignItems:"center",whiteSpace:"nowrap",background:"rgba(200,169,110,0.03)"}}>Primary Stack</div>
          {["MongoDB","Express.js","React.js","Node.js"].map((t,i) => (
            <div key={t} style={{flex:1,display:"flex",alignItems:"center",gap:10,padding:"18px 20px",borderRight: i<3 ? "1px solid var(--border)" : "none",transition:"background 0.2s"}}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(200,169,110,0.05)"}
            onMouseLeave={e=>e.currentTarget.style.background="none"}
            >
              <span style={{fontFamily:"var(--font-mono)",fontSize:"0.56rem",color:"var(--accent)",opacity:0.5}}>0{i+1}</span>
              <span style={{fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"1rem",fontWeight:600,color:"var(--white)"}}>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){.skills-grid{grid-template-columns:1fr !important}}`}</style>
    </section>
  );
}
