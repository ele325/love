import { useState, useEffect } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Quicksand:wght@300;400;500&display=swap');

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  html { scroll-behavior: smooth; }

  body {
    background: #fdf0f5;
    font-family: 'Quicksand', sans-serif;
    overflow-x: hidden;
  }

  /* ── Stars ── */
  @keyframes twinkle {
    0%,100% { opacity:0.2; transform:scale(1); }
    50%      { opacity:1;   transform:scale(1.4); }
  }
  .star {
    position:fixed; border-radius:50%;
    background:#fff;
    animation: twinkle linear infinite;
    pointer-events:none; z-index:0;
  }

  /* ── Particles ── */
  @keyframes drift {
    0%   { transform:translateY(0) translateX(0) rotate(0deg); opacity:0; }
    10%  { opacity:.8; }
    90%  { opacity:.6; }
    100% { transform:translateY(-100vh) translateX(var(--dx)) rotate(720deg); opacity:0; }
  }
  .particle {
    position:fixed; bottom:-20px; border-radius:50%;
    animation: drift linear infinite;
    pointer-events:none; z-index:0;
  }

  /* ── Shared ── */
  @keyframes fadeUp   { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
  @keyframes pulse    { 0%,100%{transform:scale(1)} 50%{transform:scale(1.2)} }
  @keyframes glow     { 0%,100%{box-shadow:0 0 20px #f4a7c3aa} 50%{box-shadow:0 0 50px #f4a7c3ff, 0 0 80px #f9c6e0aa} }
  @keyframes spin     { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes heartPop {
    0%   { transform:scale(0) rotate(-20deg); opacity:0; }
    60%  { transform:scale(1.3) rotate(5deg); opacity:1; }
    100% { transform:scale(1) rotate(0deg); opacity:1; }
  }
  @keyframes burst {
    0%   { transform:translate(0,0) scale(1); opacity:1; }
    100% { transform:translate(var(--bx),var(--by)) scale(0); opacity:0; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes borderDance {
    0%,100% { border-color: #f4a7c3; }
    33%     { border-color: #c084b8; }
    66%     { border-color: #f9c6e0; }
  }

  .app {
    min-height:100vh;
    background: linear-gradient(160deg,#fff0f8 0%,#fce4f2 40%,#f0e0ff 100%);
    position:relative;
  }

  /* ── NAV ── */
  .nav {
    position:fixed; top:0; left:0; right:0; z-index:50;
    display:flex; justify-content:center; gap:32px;
    padding:18px 0;
    background:rgba(255,240,248,0.75);
    backdrop-filter:blur(12px);
    border-bottom:1px solid rgba(244,167,195,0.25);
  }
  .nav-link {
    font-family:'Quicksand',sans-serif;
    font-size:.78rem; letter-spacing:3px; text-transform:uppercase;
    color:#c084b8; cursor:pointer; border:none; background:transparent;
    padding:4px 0; position:relative; transition:color .3s;
  }
  .nav-link::after {
    content:''; position:absolute; bottom:0; left:0; right:0; height:1px;
    background:#f4a7c3; transform:scaleX(0); transition:transform .3s;
    transform-origin:center;
  }
  .nav-link:hover,.nav-link.active { color:#e86fa0; }
  .nav-link:hover::after,.nav-link.active::after { transform:scaleX(1); }

  /* ── MUSIC BTN ── */
  .music-btn {
    position:fixed; bottom:28px; right:28px; z-index:100;
    width:52px; height:52px; border-radius:50%;
    border:1.5px solid #f4a7c3;
    background:rgba(255,240,248,0.9);
    backdrop-filter:blur(8px);
    cursor:pointer; display:flex; align-items:center; justify-content:center;
    font-size:1.3rem; transition:all .3s;
    box-shadow:0 4px 20px rgba(244,167,195,0.4);
  }
  .music-btn:hover { transform:scale(1.1); box-shadow:0 6px 30px rgba(244,167,195,0.7); }
  .music-btn.playing { animation: glow 2s ease infinite; }

  /* ── SECTIONS ── */
  .section {
    min-height:100vh; position:relative; z-index:1;
    display:flex; flex-direction:column;
    align-items:center; justify-content:center;
    padding:100px 24px 60px;
  }

  /* ── HERO ── */
  .hero { text-align:center; }

  .hero-orb {
    width:180px; height:180px; border-radius:50%;
    background:radial-gradient(circle at 35% 35%, #fff8fc, #f9c6e0 50%, #e86fa0 100%);
    margin:0 auto 40px;
    display:flex; align-items:center; justify-content:center;
    font-size:4.5rem;
    animation: float 4s ease infinite, glow 3s ease infinite;
    border:2px solid rgba(244,167,195,0.5);
    position:relative;
  }
  .hero-orb::before {
    content:''; position:absolute; inset:-8px; border-radius:50%;
    border:1px dashed rgba(244,167,195,0.4);
    animation: spin 12s linear infinite;
  }
  .hero-orb::after {
    content:''; position:absolute; inset:-20px; border-radius:50%;
    border:1px dashed rgba(244,167,195,0.2);
    animation: spin 20s linear infinite reverse;
  }

  .hero-title {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(2.8rem,8vw,5.5rem);
    font-weight:300; font-style:italic;
    background: linear-gradient(120deg,#e86fa0,#c084b8,#e86fa0);
    background-size:200% auto;
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    animation:fadeUp 1.2s ease forwards, shimmer 4s linear infinite;
    margin-bottom:16px; line-height:1.1;
  }
  .hero-sub {
    font-size:.85rem; letter-spacing:5px; text-transform:uppercase;
    color:#c8a0c0; animation:fadeUp 1.6s ease forwards; margin-bottom:48px;
  }
  .hero-scroll {
    font-size:.75rem; letter-spacing:3px; text-transform:uppercase;
    color:#e0b8d4; cursor:pointer; border:none; background:transparent;
    animation:float 3s ease infinite;
  }

  /* ── SECTION TITLE ── */
  .sec-title {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(1.8rem,4vw,3rem);
    font-weight:300; font-style:italic;
    color:#c054a0; margin-bottom:12px; text-align:center;
  }
  .sec-line {
    width:60px; height:1px; background:linear-gradient(90deg,transparent,#f4a7c3,transparent);
    margin:0 auto 48px;
  }

  /* ── MESSAGE CARD ── */
  .msg-card {
    max-width:620px; width:100%;
    background:rgba(255,255,255,0.7);
    backdrop-filter:blur(16px);
    border:1px solid rgba(244,167,195,0.35);
    border-radius:32px; padding:52px 48px;
    position:relative; overflow:hidden;
    animation: fadeUp .8s ease forwards;
  }
  .msg-card::before {
    content:''; position:absolute; top:-60px; right:-60px;
    width:160px; height:160px; border-radius:50%;
    background:radial-gradient(circle, rgba(249,198,224,.5) 0%, transparent 70%);
    pointer-events:none;
  }
  .msg-card p {
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:1.25rem; line-height:2;
    color:#8b4580; margin-bottom:20px;
  }
  .msg-sig {
    text-align:right; font-size:.78rem; letter-spacing:3px;
    text-transform:uppercase; color:#e0a0c8;
    font-family:'Quicksand',sans-serif;
  }

  /* ── TIMELINE ── */
  .timeline { max-width:560px; width:100%; position:relative; }
  .tl-line {
    position:absolute; left:50%; top:0; bottom:0; width:1px;
    background:linear-gradient(180deg,transparent,rgba(244,167,195,.6),transparent);
    transform:translateX(-50%);
  }
  .tl-item {
    display:flex; align-items:flex-start;
    margin-bottom:48px; position:relative;
  }
  .tl-item:nth-child(odd)  { flex-direction:row; }
  .tl-item:nth-child(even) { flex-direction:row-reverse; }
  .tl-gem {
    position:absolute; left:50%; transform:translateX(-50%);
    width:18px; height:18px; border-radius:50%;
    background:linear-gradient(135deg,#f9c6e0,#e86fa0);
    border:3px solid #fff;
    box-shadow:0 0 14px rgba(232,111,160,.6);
    top:8px; z-index:2;
    animation: pulse 3s ease infinite;
  }
  .tl-card {
    width:calc(50% - 36px);
    background:rgba(255,255,255,.65);
    backdrop-filter:blur(10px);
    border:1px solid rgba(244,167,195,.3);
    border-radius:20px; padding:18px 20px;
    transition:transform .3s, box-shadow .3s;
  }
  .tl-card:hover {
    transform:translateY(-4px);
    box-shadow:0 12px 40px rgba(244,167,195,.4);
  }
  .tl-item:nth-child(odd)  .tl-card { margin-left:auto; }
  .tl-item:nth-child(even) .tl-card { margin-right:auto; }
  .tl-date {
    font-size:.7rem; letter-spacing:2.5px; text-transform:uppercase;
    color:#e0a0c8; margin-bottom:6px;
  }
  .tl-text {
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:1rem; color:#8b4580; line-height:1.65;
  }

  /* ── LETTRE ── */
  .lettre-wrap {
    max-width:620px; width:100%;
    background:rgba(255,255,255,.72);
    backdrop-filter:blur(16px);
    border:1px solid rgba(244,167,195,.35);
    border-radius:32px; padding:56px 52px 44px;
    position:relative;
  }
  .lettre-deco {
    position:absolute; top:-2px; left:32px;
    font-family:'Cormorant Garamond',serif;
    font-size:8rem; color:rgba(244,167,195,.18);
    line-height:1; pointer-events:none;
  }
  .lettre-wrap p {
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:1.15rem;
    line-height:1.95; color:#8b4580; margin-bottom:20px;
    position:relative; z-index:1;
  }
  .lettre-close {
    text-align:right; font-size:.78rem; letter-spacing:3px;
    text-transform:uppercase; color:#e0a0c8;
    font-family:'Quicksand',sans-serif;
    position:relative; z-index:1;
  }

  /* ── SURPRISE ── */
  .surprise-section { text-align:center; }
  .surprise-hint {
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:1.2rem; color:#c8a0c0;
    margin-bottom:40px; animation: fadeUp .8s ease forwards;
  }
  .surprise-box {
    width:220px; height:220px; margin:0 auto 40px;
    border-radius:50%; cursor:pointer; position:relative;
    display:flex; align-items:center; justify-content:center;
    transition:transform .3s;
  }
  .surprise-box:hover { transform:scale(1.06); }

  .surprise-ring {
    position:absolute; inset:0; border-radius:50%;
    border:2px solid transparent;
    background:linear-gradient(#fff,#fff) padding-box,
               linear-gradient(45deg,#f9c6e0,#c084b8,#f4a7c3,#e86fa0) border-box;
    animation: borderDance 3s ease infinite, spin 8s linear infinite;
  }
  .surprise-ring2 {
    position:absolute; inset:14px; border-radius:50%;
    border:1px dashed rgba(244,167,195,.5);
    animation: spin 12s linear infinite reverse;
  }
  .surprise-inner {
    width:150px; height:150px; border-radius:50%;
    background:radial-gradient(circle at 35% 35%, #fff8fc, #f9c6e0 60%, #e86fa0);
    display:flex; align-items:center; justify-content:center;
    font-size:3.5rem; position:relative; z-index:1;
    box-shadow:0 0 40px rgba(244,167,195,.6);
    transition:all .5s;
  }
  .surprise-inner.revealed {
    background:radial-gradient(circle at 35% 35%, #fff8fc, #c084b8 60%, #8b4580);
    box-shadow:0 0 60px rgba(192,132,184,.8);
  }

  .surprise-msg {
    max-width:500px; margin:0 auto;
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:1.5rem;
    color:#c054a0; line-height:1.7;
    animation: heartPop .7s cubic-bezier(.34,1.56,.64,1) forwards;
  }
  .surprise-sub {
    font-family:'Quicksand',sans-serif;
    font-size:.85rem; letter-spacing:2px; text-transform:uppercase;
    color:#e0a0c8; margin-top:16px;
    animation: fadeIn .8s .4s ease forwards; opacity:0;
  }

  .burst-particle {
    position:fixed; pointer-events:none; z-index:999;
    font-size:1.4rem;
    animation: burst 1.2s ease forwards;
  }

  /* ── PARDON ── */
  .pardon-section { text-align:center; }
  .sorry-pills {
    display:flex; flex-wrap:wrap; justify-content:center;
    gap:12px; max-width:500px; margin:0 auto 48px;
  }
  .pill {
    padding:9px 22px;
    background:rgba(255,255,255,.7);
    border:1px solid rgba(244,167,195,.5);
    border-radius:999px; font-size:.85rem;
    color:#c084b8; backdrop-filter:blur(8px);
    animation: fadeUp .5s ease forwards; opacity:0;
    transition:all .3s;
  }
  .pill:hover {
    background:rgba(249,198,224,.4);
    border-color:#e86fa0; color:#e86fa0;
    transform:translateY(-3px);
  }

  .pardon-btn {
    padding:18px 60px;
    background:linear-gradient(135deg,#f4a7c3,#c084b8);
    border:none; border-radius:999px;
    font-family:'Quicksand',sans-serif;
    font-size:1rem; letter-spacing:2px;
    text-transform:uppercase; color:#fff;
    cursor:pointer;
    box-shadow:0 8px 30px rgba(244,167,195,.6);
    transition:all .3s;
    position:relative; overflow:hidden;
  }
  .pardon-btn::before {
    content:''; position:absolute; inset:0;
    background:linear-gradient(135deg,#e86fa0,#8b4580);
    opacity:0; transition:opacity .3s;
  }
  .pardon-btn:hover::before { opacity:1; }
  .pardon-btn span { position:relative; z-index:1; }
  .pardon-btn:disabled {
    background:linear-gradient(135deg,#e86fa0,#8b4580);
    cursor:default;
  }

  .pardon-response {
    margin-top:36px;
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:2rem; color:#c054a0;
    animation: heartPop .8s cubic-bezier(.34,1.56,.64,1) forwards;
    line-height:1.4;
  }
  .pardon-sub {
    font-size:.8rem; letter-spacing:3px; text-transform:uppercase;
    color:#e0a0c8; margin-top:12px;
    animation: fadeIn .8s .5s ease forwards; opacity:0;
  }

  /* ── FOOTER ── */
  .footer {
    text-align:center; padding:40px 24px 60px;
    position:relative; z-index:1;
  }
  .footer-hearts { font-size:1.1rem; color:#f4a7c3; letter-spacing:10px; }
  .footer-text {
    font-family:'Cormorant Garamond',serif;
    font-style:italic; font-size:.9rem; color:#d4a0c4;
    margin-top:12px; letter-spacing:2px;
  }

  @media(max-width:500px) {
    .tl-line { display:none; }
    .tl-item, .tl-item:nth-child(even) { flex-direction:column !important; }
    .tl-card, .tl-item:nth-child(odd) .tl-card,
    .tl-item:nth-child(even) .tl-card { width:100%; margin:0; }
    .tl-gem { display:none; }
    .lettre-wrap,.msg-card { padding:36px 24px; }
    .nav { gap:16px; }
    .nav-link { font-size:.65rem; letter-spacing:1.5px; }
  }
`;

const SECTIONS_IDS = ['hero','love','memories','letter','surprise','forgive'];
const SECTION_LABELS = ['Home','Love','Memories','Letter','Surprise','Forgive'];

const memories = [
  {
    date: "The moment I first saw you",
    text: "I didn't know it then, but my whole world quietly shifted. Something deep inside me whispered — this person is going to mean everything to you."
  },
  {
    date: "The way you laugh",
    text: "Your laugh is my favorite sound in the entire universe. It fills every empty corner of my heart and makes me forget every worry I've ever had."
  },
  {
    date: "Our quiet moments together",
    text: "With you, silence is never empty. It's warm, it's safe, it's home. I could stay in those moments with you forever and never need anything else."
  },
  {
    date: "Every single morning",
    text: "Before I open my eyes, before the world begins — my first thought is always you, Xloyti. Always you. And it always will be."
  },
];

const sorryFor = [
  "my careless words","my painful silences","my stupid mistakes",
  "every tear I caused you","letting my pride hurt us","not holding you tighter",
];


function Stars() {
  const stars = Array.from({length:60},(_,i)=>({
    id:i,
    left:`${Math.random()*100}vw`,
    top:`${Math.random()*100}vh`,
    size: 1+Math.random()*3,
    dur:`${2+Math.random()*4}s`,
    delay:`${Math.random()*5}s`,
  }));
  return <>{stars.map(s=>(
    <div key={s.id} className="star" style={{
      left:s.left,top:s.top,
      width:s.size,height:s.size,
      animationDuration:s.dur,animationDelay:s.delay,
    }}/>
  ))}</>;
}

function Particles() {
  const parts = Array.from({length:18},(_,i)=>({
    id:i,
    left:`${Math.random()*100}vw`,
    size:4+Math.random()*6,
    color:['#f9c6e0','#f4a7c3','#c084b8','#e86fa0','#fff0f8'][Math.floor(Math.random()*5)],
    dur:`${8+Math.random()*10}s`,
    delay:`${Math.random()*10}s`,
    dx:`${(Math.random()-0.5)*120}px`,
  }));
  return <>{parts.map(p=>(
    <div key={p.id} className="particle" style={{
      left:p.left,width:p.size,height:p.size,
      background:p.color,opacity:.7,
      animationDuration:p.dur,animationDelay:p.delay,
      '--dx':p.dx,
    }}/>
  ))}</>;
}

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [surprised, setSurprised] = useState(false);
  const [pardoned, setPardoned] = useState(false);
  const [bursts, setBursts] = useState([]);
  const [playing, setPlaying] = useState(false);

  useEffect(()=>{
    const obs = new IntersectionObserver(
      entries=>entries.forEach(e=>{
        if(e.isIntersecting){
          const i=SECTIONS_IDS.indexOf(e.target.id);
          if(i>=0) setActiveSection(i);
        }
      }),{threshold:.45}
    );
    ['hero','love','memories','letter','surprise','forgive'].forEach(id=>{
      const el=document.getElementById(id);
      if(el) obs.observe(el);
    });
    return ()=>obs.disconnect();
  },[]);

  const scrollTo = id =>
    document.getElementById(id)?.scrollIntoView({behavior:'smooth'});

  const spawnBursts = (count=16) => {
    const items = Array.from({length:count},(_,i)=>({
      id:Date.now()+i,
      left:`${20+Math.random()*60}vw`,
      top:`${20+Math.random()*60}vh`,
      bx:`${(Math.random()-.5)*260}px`,
      by:`${-80-Math.random()*140}px`,
      sym:['🌸','💕','✨','🌷','💖','⭐','🩷'][Math.floor(Math.random()*7)],
    }));
    setBursts(items);
    setTimeout(()=>setBursts([]),1500);
  };

  const toggleMusic = () => setPlaying(p => !p);

  const handleSurprise = () => {
    if(surprised) return;
    setSurprised(true);
    spawnBursts(20);
  };

  const handlePardon = () => {
    if(pardoned) return;
    setPardoned(true);
    spawnBursts(24);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <Stars/>
        <Particles/>

        {bursts.map(b=>(
          <div key={b.id} className="burst-particle" style={{
            left:b.left,top:b.top,'--bx':b.bx,'--by':b.by,
          }}>{b.sym}</div>
        ))}

        {/* NAV */}
        <nav className="nav">
          {SECTION_LABELS.map((label,i)=>(
            <button key={i}
              className={`nav-link${activeSection===i?' active':''}`}
              onClick={()=>scrollTo(SECTIONS_IDS[i])}>
              {label}
            </button>
          ))}
        </nav>

        {/* MUSIC */}
        <button className={`music-btn${playing?' playing':''}`} onClick={toggleMusic}
          title={playing?'Pause':'Play music'}>
          {playing ? '🎵' : '🎶'}
        </button>

        {/* Hidden YouTube Player - Elissa Halet Hob */}
        {playing && (
          <iframe
            style={{ position:'fixed', top:'-9999px', left:'-9999px', width:'1px', height:'1px', opacity:0, pointerEvents:'none' }}
            src="https://www.youtube.com/embed/2F02Yk9R8uI?autoplay=1&loop=1&playlist=2F02Yk9R8uI&controls=0&mute=0"
            allow="autoplay; encrypted-media"
            title="Elissa - Halet Hob"
          />
        )}

        {/* ── HERO ── */}
        <section id="hero" className="section hero">
          <div className="hero-orb">🌸</div>
          <h1 className="hero-title">Pour Toi,<br/>Papaty Habibi</h1>
          <p className="hero-sub">every word here belongs only to you</p>
          <button className="hero-scroll" onClick={()=>scrollTo('love')}>
            ↓ &nbsp; discover &nbsp; ↓
          </button>
        </section>

        {/* ── MESSAGE D'AMOUR ── */}
        <section id="love" className="section">
          <h2 className="sec-title">What I feel for you</h2>
          <div className="sec-line"/>
          <div className="msg-card">
            <p>
              Rouhi, loving you is the most natural thing I have ever done. You didn't just walk into my life — you became it. Every morning I wake up and I am grateful, so deeply grateful, that you exist and that you are mine.
            </p>
            <p>
              You have no idea how much light you carry. The way you speak, the way you care, the way you simply are — it moves something in me that nothing else ever could. I love you not just with my heart, but with every breath, every thought, every version of me that has ever existed.
            </p>
            <p>
              You are my safe place, my greatest adventure, and my most beautiful feeling. I choose you. Every single day, without hesitation — I choose you.
            </p>
            <div className="msg-sig">— yours, completely and forever 🌸</div>
          </div>
        </section>

        {/* ── SOUVENIRS ── */}
        <section id="memories" className="section">
          <h2 className="sec-title">Our beautiful memories</h2>
          <div className="sec-line"/>
          <div className="timeline">
            <div className="tl-line"/>
            {memories.map((m,i)=>(
              <div className="tl-item" key={i}>
                <div className="tl-gem"/>
                <div className="tl-card">
                  <div className="tl-date">{m.date}</div>
                  <div className="tl-text">{m.text}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── LETTRE ── */}
        <section id="letter" className="section">
          <h2 className="sec-title">My letter from the heart</h2>
          <div className="sec-line"/>
          <div className="lettre-wrap">
            <span className="lettre-deco">"</span>
            <p>Baba lghali, I have been sitting with this weight on my chest, searching for words worthy of how sorry I truly am. The truth is — there are none. No words are big enough to hold how much I regret hurting you.</p>
            <p>You gave me your heart. You trusted me with the most precious thing you have. And in my moments of weakness, of pride, of thoughtlessness — I let you down. That breaks me more than you know.</p>
            <p>I am not asking you to forget. I am only asking you to believe this: you are the love of my life. Losing your smile, your warmth, your trust — that is a pain I never want to feel again. And I will spend every day making sure you never doubt how deeply, how completely, how endlessly I love you.</p>
            <p>You deserve the world, babe. And I want to be the one who gives it to you.</p>
            <div className="lettre-close">forever yours, with all that I am 🌸</div>
          </div>
        </section>

        {/* ── SURPRISE ── */}
        <section id="surprise" className="section surprise-section">
          <h2 className="sec-title">A surprise just for you</h2>
          <div className="sec-line"/>
          <p className="surprise-hint">
            {surprised ? "This is what I feel for you, every single day 💖" : "There is something I've been holding in my heart... click to see it 🌸"}
          </p>
          <div className="surprise-box" onClick={handleSurprise}>
            <div className="surprise-ring"/>
            <div className="surprise-ring2"/>
            <div className={`surprise-inner${surprised?' revealed':''}`}>
              {surprised ? '💖' : '🌸'}
            </div>
          </div>
          {surprised && (
            <>
              <div className="surprise-msg">{SURPRISE_TEXT}</div>
              <div className="surprise-sub">no one will ever love you the way I do</div>
            </>
          )}
        </section>

        {/* ── PARDON ── */}
        <section id="forgive" className="section pardon-section">
          <h2 className="sec-title">Will you forgive me?</h2>
          <div className="sec-line"/>
          <div className="sorry-pills">
            {sorryFor.map((w,i)=>(
              <div className="pill" key={i} style={{animationDelay:`${i*0.1}s`}}>{w}</div>
            ))}
          </div>
          <button className="pardon-btn" onClick={handlePardon} disabled={pardoned}>
            <span>{pardoned ? '💖 Thank you, my love 💖' : 'Yes, I forgive you 💕'}</span>
          </button>
          {pardoned && (
            <>
              <div className="pardon-response">Thank you, albouchi. You just made my whole world right again. 🌸</div>
              <div className="pardon-sub">I promise — I will never take you for granted again</div>
            </>
          )}
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-hearts">🌸 💕 🌸 💕 🌸</div>
          <div className="footer-text">made with every piece of my heart, only for you, Xloyti</div>
        </footer>
      </div>
    </>
  );
}