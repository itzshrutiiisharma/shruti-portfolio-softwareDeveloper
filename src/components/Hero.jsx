import { useEffect, useState, useRef } from "react";
import { personal, links, stats } from "../data/index.js";
import SidePanel from "./SidePanel.jsx";


const WORDS = personal.tagline;

/* ── Real Brand SVG Icons ── */
const GithubIcon = () => (
  <svg viewBox="0 0 98 96" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const LeetcodeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H19.7a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
);

const TwitterXIcon = () => (
  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const SOCIALS = [
  { Icon: GithubIcon,   url: links.github,   label: "GitHub",   hoverColor: "#f0ece4" },
  { Icon: LinkedinIcon, url: links.linkedin, label: "LinkedIn", hoverColor: "#0a66c2" },
  { Icon: LeetcodeIcon, url: links.leetcode, label: "LeetCode", hoverColor: "#ffa116" },
  { Icon: TwitterXIcon, url: links.twitter,  label: "Twitter",  hoverColor: "#f0ece4" },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [word, setWord] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const timeout = useRef(null);

  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);

  /* Load a bold, unique — but still clean & legible — display Google Font for the headline (once) */
  useEffect(() => {
    if (document.getElementById("hero-headline-font-link")) return;
    const link = document.createElement("link");
    link.id = "hero-headline-font-link";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap";
    document.head.appendChild(link);
  }, []);

  /* Typewriter */
  useEffect(() => {
    const current = WORDS[wordIdx];
    if (!deleting && word === current) {
      timeout.current = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && word === "") {
      setDeleting(false);
      setWordIdx(i => (i + 1) % WORDS.length);
    } else {
      timeout.current = setTimeout(() => {
        setWord(prev => deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1));
      }, deleting ? 45 : 80);
    }
    return () => clearTimeout(timeout.current);
  }, [word, deleting, wordIdx]);

  const anim = (delay = 0) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "none" : "translateY(26px)",
    transition: `opacity 0.8s ${delay}s var(--ease), transform 0.8s ${delay}s var(--ease)`,
  });

  return (
    <>
      <section id="home" style={{
        height: "100vh", minHeight: "600px", width: "100%",
        display: "flex", flexDirection: "column",
        position: "relative", overflow: "hidden",
      }}>

        {/* ── Photo background ── */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "url('/images/hero-photo.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}>
          {/* Left-heavy gradient so photo shows on right, text readable on left */}
          <div style={{position:"absolute",inset:0,background:"linear-gradient(100deg,rgba(6,6,14,0.97) 0%,rgba(6,6,14,0.92) 38%,rgba(6,6,14,0.65) 58%,rgba(6,6,14,0.2) 80%,rgba(6,6,14,0.05) 100%)"}}/>
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:"28%",background:"linear-gradient(to top,var(--bg-deep),transparent)"}}/>
        </div>

        {/* Animated grid */}
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(200,169,110,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(200,169,110,0.025) 1px,transparent 1px)",backgroundSize:"80px 80px",animation:"gridMove 28s linear infinite",zIndex:1,pointerEvents:"none"}}/>

        {/* Orbs */}
        <div style={{position:"absolute",top:"5%",left:"2%",width:"40vw",height:"40vw",maxWidth:520,borderRadius:"50%",background:"radial-gradient(circle,rgba(200,169,110,0.09) 0%,transparent 65%)",animation:"orb1 14s ease-in-out infinite",pointerEvents:"none",zIndex:2}}/>
        <div style={{position:"absolute",bottom:"10%",left:"15%",width:"25vw",height:"25vw",maxWidth:360,borderRadius:"50%",background:"radial-gradient(circle,rgba(124,106,247,0.07) 0%,transparent 65%)",animation:"orb3 20s ease-in-out infinite",pointerEvents:"none",zIndex:2}}/>

        {/* ── LEFT-ALIGNED Content ── */}
        {/* NOTE: intentionally not using the global .container class here — it applies a
            max-width + auto side-margins which was pushing this content ~450px away from
            the left edge. We take full width and control our own small left inset instead. */}
        <div style={{
          flex:1, width:"100%", maxWidth:"none", margin:0,
          display:"flex", alignItems:"center",
          position:"relative", zIndex:3,
          paddingTop:80,
          paddingLeft:"clamp(24px,5vw,64px)",
          paddingRight:"clamp(24px,5vw,64px)",
          boxSizing:"border-box",
        }}>
          {/* constrain to left half so photo shows right */}
          <div style={{width:"100%",maxWidth:620}}>

            {/* SHRUTI — white, animated gradient */}
            <div style={{...anim(0.12), marginBottom:0, lineHeight:1}}>
              <div style={{
                fontFamily:"'Space Grotesk', var(--font-hero), sans-serif",
                fontWeight:700,
                fontSize:"clamp(2.4rem,5.6vw,4.4rem)",
                lineHeight:1.08,
                letterSpacing:"-0.01em",
                textTransform:"none",
                background:"linear-gradient(135deg,#f0ece4 0%,#c8a96e 40%,#f0ece4 60%,#c8a96e 100%)",
                WebkitBackgroundClip:"text",
                WebkitTextFillColor:"transparent",
                backgroundSize:"250% auto",
                animation:"shimmer 6s linear infinite",
              }}>Developer, Coder &</div>

              {/* SHARMA — gold gradient animated */}
              <div style={{
                fontFamily:"'Space Grotesk', var(--font-hero), sans-serif",
                fontWeight:700,
                fontSize:"clamp(2rem,4.6vw,3.6rem)",
                lineHeight:1.08,
                letterSpacing:"-0.01em",
                textTransform:"none",
                background:"linear-gradient(135deg,var(--accent) 0%,#e8c87a 35%,#d4a040 55%,var(--accent2) 80%,var(--accent) 100%)",
                WebkitBackgroundClip:"text",
                WebkitTextFillColor:"transparent",
                backgroundSize:"250% auto",
                animation:"shimmer 4s linear infinite reverse",
                marginBottom:20,
              }}>Lifelong learner</div>
            </div>

            {/* Typewriter */}
            <div style={{...anim(0.28), marginBottom:18, minHeight:50, display:"flex", alignItems:"center"}}>
              <span style={{
                fontFamily:"var(--font-display)",
                fontStyle:"italic",
                fontWeight:600,
                fontSize:"clamp(1.4rem,3.2vw,2.4rem)",
                color:"var(--accent)",
                letterSpacing:"0.01em",
              }}>
                {word}
                <span style={{animation:"blink 1s infinite", fontWeight:300, marginLeft:1}}>|</span>
              </span>
            </div>

            {/* Description */}
            <p style={{...anim(0.38), fontFamily:"var(--font-body)", fontSize:"clamp(0.88rem,1.4vw,1rem)", color:"rgba(240,236,228,0.65)", lineHeight:1.85, maxWidth:460, marginBottom:36}}>
              MERN Stack Developer with hands-on experience in full-stack development, API integrations, and real-time problem solving.
            </p>

            {/* CTA buttons */}
            <div style={{...anim(0.48), display:"flex", alignItems:"center", gap:12, flexWrap:"wrap", marginBottom:36}}>
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})} style={{background:"linear-gradient(135deg,var(--accent),#d4b06a)",color:"var(--bg-deep)",border:"none",padding:"13px 28px",borderRadius:6,fontFamily:"var(--font-body)",fontSize:"0.9rem",fontWeight:600,cursor:"pointer",transition:"transform 0.2s,box-shadow 0.2s",whiteSpace:"nowrap"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 10px 36px rgba(200,169,110,0.4)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}
              >View My Work →</button>

              <button onClick={() => setPanelOpen(true)} style={{background:"rgba(124,106,247,0.12)",border:"1px solid rgba(124,106,247,0.45)",color:"#b4a8fc",padding:"13px 22px",borderRadius:6,fontFamily:"var(--font-body)",fontSize:"0.9rem",fontWeight:500,cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:8}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(124,106,247,0.22)";e.currentTarget.style.transform="translateY(-2px)"}}
              onMouseLeave={e=>{e.currentTarget.style.background="rgba(124,106,247,0.12)";e.currentTarget.style.transform="none"}}
              >◈ Full Profile</button>

              <button onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})} style={{background:"none",border:"1px solid rgba(240,236,228,0.18)",color:"rgba(240,236,228,0.75)",padding:"13px 22px",borderRadius:6,fontFamily:"var(--font-body)",fontSize:"0.9rem",cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(240,236,228,0.6)";e.currentTarget.style.color="var(--white)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(240,236,228,0.18)";e.currentTarget.style.color="rgba(240,236,228,0.75)"}}
              >Get In Touch</button>
            </div>

            {/* Social icons row */}
            <div style={{...anim(0.56), display:"flex", alignItems:"center", gap:10, marginBottom:44}}>
              {SOCIALS.map(({ Icon, url, label, hoverColor }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" title={label}
                  style={{width:44,height:44,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid rgba(200,169,110,0.2)",borderRadius:10,color:"var(--gray-400)",backdropFilter:"blur(10px)",background:"rgba(6,6,14,0.5)",transition:"all 0.25s"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=hoverColor;e.currentTarget.style.color=hoverColor;e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=`0 8px 24px ${hoverColor}33`;e.currentTarget.style.background=`${hoverColor}15`}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(200,169,110,0.2)";e.currentTarget.style.color="var(--gray-400)";e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";e.currentTarget.style.background="rgba(6,6,14,0.5)"}}
                ><Icon /></a>
              ))}
            </div>

            {/* Stats */}
            <div style={{...anim(0.64), display:"flex", gap:0, flexWrap:"wrap"}}>
              {stats.map((s,i) => (
                <div key={i} style={{paddingRight:26,marginRight:26,borderRight: i<stats.length-1 ? "1px solid rgba(200,169,110,0.15)" : "none",marginBottom:10}}>
                  <div style={{fontFamily:"var(--font-hero)",fontSize:"clamp(1.7rem,3vw,2.5rem)",color:"var(--accent)",letterSpacing:"0.04em",lineHeight:1}}>{s.value}</div>
                  <div style={{fontFamily:"var(--font-mono)",fontSize:"0.55rem",letterSpacing:"0.14em",color:"rgba(240,236,228,0.4)",textTransform:"uppercase",marginTop:3}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ticker */}
        <div style={{borderTop:"1px solid rgba(200,169,110,0.1)",padding:"12px 0",overflow:"hidden",background:"rgba(6,6,14,0.65)",backdropFilter:"blur(14px)",position:"relative",zIndex:3,flexShrink:0}}>
          <div style={{display:"flex",width:"max-content",animation:"ticker 35s linear infinite"}}>
            {[...Array(2)].map((_,ri) =>
              ["React.js","Node.js","MongoDB","Express","JavaScript","TypeScript","REST API","Socket.io","Redux","Next.js","Docker","GraphQL"].map((t,i) => (
                <span key={`${ri}-${i}`} style={{fontFamily:"var(--font-mono)",fontSize:"0.6rem",letterSpacing:"0.2em",color:"rgba(200,169,110,0.3)",textTransform:"uppercase",padding:"0 22px",display:"flex",alignItems:"center",gap:22,whiteSpace:"nowrap"}}>
                  {t} <span style={{fontSize:"0.35rem",opacity:0.4}}>◆</span>
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      <SidePanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </>
  );
}
