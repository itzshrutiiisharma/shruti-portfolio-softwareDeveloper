import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { personal, links } from "../data/index.js";

const SOCIALS = [
  { name:"GitHub",   handle:"@shrutisharma", url:links.github,   tag:"GH", color:"var(--white)"  },
  { name:"LeetCode", handle:"@shrutisharma", url:links.leetcode, tag:"LC", color:"var(--accent)"  },
  { name:"LinkedIn", handle:"Shruti Sharma", url:links.linkedin, tag:"LI", color:"var(--accent2)" },
  { name:"Twitter",  handle:"@shrutisharma", url:links.twitter,  tag:"TW", color:"var(--accent3)" },
];

export default function Contact() {
  const [ref, inView] = useInView(0.1);
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  const c = (d="") => `reveal${inView?" visible":""} ${d}`;

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name:"", email:"", message:"" });
  };

  return (
    <section id="contact" ref={ref} style={{padding:"130px 0 0",position:"relative",overflow:"hidden"}}>
      {/* Section unique gradient — warm amber/gold */}
      <div style={{position:"absolute",inset:0,background:"linear-gradient(160deg,#080608 0%,#100c06 35%,#0e0a08 65%,#080608 100%)"}}/>
      <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:"linear-gradient(to right,transparent,rgba(200,169,110,0.25),transparent)"}}/>
      <div style={{position:"absolute",top:"10%",right:"-5%",width:"45vw",height:"45vw",maxWidth:650,borderRadius:"50%",background:"radial-gradient(circle,rgba(200,169,110,0.07) 0%,transparent 65%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"20%",left:"-5%",width:"30vw",height:"30vw",maxWidth:450,borderRadius:"50%",background:"radial-gradient(circle,rgba(244,114,182,0.05) 0%,transparent 65%)",pointerEvents:"none"}}/>

      <div className="container" style={{position:"relative",zIndex:1}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,paddingBottom:80,alignItems:"start"}} className="contact-grid">
          {/* Left */}
          <div>
            <div className={`section-label ${c()}`} style={{color:"var(--accent)"}}>Contact</div>
            <h2 className={c("d1")} style={{fontFamily:"var(--font-hero)",fontSize:"clamp(2.8rem,7vw,6rem)",lineHeight:0.9,letterSpacing:"0.03em",textTransform:"uppercase",marginBottom:20}}>
              Let's Work<br/>
              <span style={{background:"linear-gradient(135deg,var(--accent),#e8c87a)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Together.</span>
            </h2>
            <p className={c("d2")} style={{fontSize:"0.95rem",color:"var(--gray-300)",lineHeight:1.8,maxWidth:380,marginBottom:32}}>
              Whether it's a project, internship, full-time role, or just a conversation about tech — my inbox is always open.
            </p>

            <a href={`mailto:${personal.email}`} className={c("d2")} style={{display:"inline-flex",alignItems:"center",gap:10,fontFamily:"var(--font-body)",fontSize:"0.92rem",fontWeight:500,color:"var(--white)",borderBottom:"1px solid var(--border)",paddingBottom:8,marginBottom:44,transition:"all 0.2s"}}
            onMouseEnter={e=>{e.currentTarget.style.color="var(--accent)";e.currentTarget.style.borderColor="var(--accent)"}}
            onMouseLeave={e=>{e.currentTarget.style.color="var(--white)";e.currentTarget.style.borderColor="var(--border)"}}
            >✉ {personal.email} ↗</a>

            <div className={c("d3")} style={{display:"flex",flexDirection:"column",gap:10}}>
              {SOCIALS.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",border:"1px solid var(--gray-800)",borderRadius:12,transition:"all 0.25s",background:"rgba(255,255,255,0.01)"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.background="var(--bg-card)";e.currentTarget.style.transform="translateX(5px)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--gray-800)";e.currentTarget.style.background="rgba(255,255,255,0.01)";e.currentTarget.style.transform="none"}}
                >
                  <div style={{width:34,height:34,background:"var(--bg-card2)",border:`1px solid ${s.color}33`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-mono)",fontSize:"0.6rem",color:s.color,flexShrink:0}}>{s.tag}</div>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"var(--font-body)",fontSize:"0.88rem",fontWeight:500,color:"var(--white)"}}>{s.name}</div>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",color:"var(--gray-500)"}}>{s.handle}</div>
                  </div>
                  <span style={{color:"var(--gray-700)"}}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className={c("d3")}>
            <div style={{background:"var(--bg-card)",border:"1px solid var(--gray-800)",borderRadius:18,padding:36,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,var(--accent),#e8c87a,var(--accent2))"}}/>
              <h3 style={{fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"1.5rem",fontWeight:600,color:"var(--white)",marginBottom:28}}>Send a Message</h3>

              {sent ? (
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:16,padding:"60px 20px",textAlign:"center"}}>
                  <div style={{width:54,height:54,background:"linear-gradient(135deg,var(--accent),#d4b06a)",color:"var(--bg-deep)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem",fontWeight:700,animation:"popIn 0.4s var(--ease)"}}>✓</div>
                  <p style={{color:"var(--gray-300)"}}>Message sent! I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:18}}>
                  {[["name","Name","Your name","text"],["email","Email","your@email.com","email"]].map(([key,label,ph,type]) => (
                    <div key={key}>
                      <label style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--gray-500)",display:"block",marginBottom:7}}>{label}</label>
                      <input type={type} placeholder={ph} required value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}
                        style={{width:"100%",background:"var(--bg-card2)",border:"1px solid var(--gray-700)",borderRadius:8,padding:"11px 14px",color:"var(--white)",fontFamily:"var(--font-body)",fontSize:"0.88rem",outline:"none",transition:"border-color 0.2s"}}
                        onFocus={e=>e.target.style.borderColor="var(--accent)"}
                        onBlur={e=>e.target.style.borderColor="var(--gray-700)"}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--gray-500)",display:"block",marginBottom:7}}>Message</label>
                    <textarea placeholder="Tell me about your project..." rows={5} required value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                      style={{width:"100%",background:"var(--bg-card2)",border:"1px solid var(--gray-700)",borderRadius:8,padding:"11px 14px",color:"var(--white)",fontFamily:"var(--font-body)",fontSize:"0.88rem",outline:"none",resize:"vertical",transition:"border-color 0.2s"}}
                      onFocus={e=>e.target.style.borderColor="var(--accent)"}
                      onBlur={e=>e.target.style.borderColor="var(--gray-700)"}
                    />
                  </div>
                  <button type="submit" style={{background:"linear-gradient(135deg,var(--accent),#d4b06a)",color:"var(--bg-deep)",border:"none",padding:14,borderRadius:8,width:"100%",fontFamily:"var(--font-body)",fontSize:"0.92rem",fontWeight:600,cursor:"pointer",transition:"transform 0.2s,box-shadow 0.2s"}}
                  onMouseEnter={e=>{e.target.style.transform="translateY(-2px)";e.target.style.boxShadow="0 10px 28px rgba(200,169,110,0.3)"}}
                  onMouseLeave={e=>{e.target.style.transform="none";e.target.style.boxShadow="none"}}
                  >Send Message ✈</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{borderTop:"1px solid var(--gray-800)",padding:"24px 0",background:"rgba(6,6,14,0.9)",backdropFilter:"blur(12px)"}}>
        <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <span style={{fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"1.15rem",fontWeight:600}}>Shruti<span style={{color:"var(--accent)"}}>.</span></span>
          <span style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",color:"var(--gray-500)"}}>© 2025 Shruti Sharma · Built with React + Vite</span>
          <span style={{fontFamily:"var(--font-mono)",fontSize:"0.62rem",color:"var(--gray-500)"}}>Made with <span style={{color:"var(--accent)"}}>♥</span> & ☕</span>
        </div>
      </div>
      <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr !important;gap:48px !important}}`}</style>
    </section>
  );
}
