/* ---------- Sound effects (synthesized live with Web Audio — no files) ---------- */
const Sfx = (() => {
  let ctx = null, master = null, muted = false, lastHover = 0;
  try { muted = localStorage.getItem("trivia-muted") === "1"; } catch(e){}
  function ac(){
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      ctx = new C(); master = ctx.createGain(); master.gain.value = 0.55;
      const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  const on = () => !muted && ac();
  function tone(f, t, d, {type="sine", vol=.3, to=null, a=.005, out=master}={}){
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t+d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t+a); g.gain.exponentialRampToValueAtTime(0.0001, t+d);
    o.connect(g); g.connect(out); o.start(t); o.stop(t+d+.05);
  }
  function bell(f, t, vol=.22, d=1.1){ // glockenspiel-ish: fundamental + inharmonic partials
    tone(f, t, d, {vol}); tone(f*2.76, t, d*.45, {vol:vol*.35}); tone(f*5.4, t, d*.22, {vol:vol*.18});
  }
  let nbuf = null;
  function noise(t, d, {vol=.2, type="bandpass", f=1500, to=null, q=1}={}){
    if (!nbuf){ nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const ch = nbuf.getChannelData(0); for (let i=0;i<ch.length;i++) ch[i]=Math.random()*2-1; }
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = nbuf; fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q; if (to) fl.frequency.exponentialRampToValueAtTime(to, t+d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t+d);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()*.5); s.stop(t+d+.05);
  }
  function jingle(t, n=5, vol=.12){ // sleigh bells shake
    for (let i=0;i<n;i++){ const tt = t + i*.045 + Math.random()*.02; noise(tt, .09, {vol, type:"highpass", f:7000}); tone(2600+Math.random()*1400, tt, .12, {vol:vol*.5, type:"triangle"}); }
  }
  const N = {C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,B5:987.77,C6:1046.5,E6:1318.5,G6:1568,C4:261.63,E4:329.63,G4:392};
  return {
    get muted(){ return muted; },
    setMuted(m){ muted = m; try { localStorage.setItem("trivia-muted", m ? "1" : "0"); } catch(e){} if (!m && ac()) bell(N.G5, ctx.currentTime, .2, .5); },
    hover(){ if (!on()) return; const now = performance.now(); if (now - lastHover < 60) return; lastHover = now; tone(1800, ctx.currentTime, .05, {vol:.05, type:"triangle"}); },
    pick(){ if (!on()) return; const t = ctx.currentTime; jingle(t, 6, .14); bell(N.E6, t+.05, .2, .8); bell(N.G6, t+.15, .16, .9); },
    tick(i){ if (!on()) return; tone(900 + (i%6)*90, ctx.currentTime, .06, {vol:.12, type:"square", to:600}); },
    land(){ if (!on()) return; const t = ctx.currentTime; [N.C5,N.E5,N.G5,N.C6].forEach((f,i)=>bell(f, t+i*.07, .18, .9)); jingle(t+.25, 5, .1); },
    qIn(){ if (!on()) return; const t = ctx.currentTime; noise(t, .35, {vol:.18, f:400, to:3500, q:.8}); bell(N.G5, t+.22, .16, .7); bell(N.C6, t+.32, .18, .9); },
    drumroll(d=.75){ if (!on()) return; const t = ctx.currentTime; for (let x=0; x<d; x+=.035) noise(t+x, .05, {vol:.08 + .14*(x/d), type:"bandpass", f:220, q:.7}); },
    reveal(){ if (!on()) return; const t = ctx.currentTime; noise(t, .9, {vol:.22, type:"highpass", f:5000}); tone(N.C4/2, t, .3, {vol:.3, to:45}); [N.C5,N.E5,N.G5,N.C6,N.E6].forEach((f,i)=>bell(f, t+.05+i*.06, .15, 1)); },
    toggle(onState){ if (!on()) return; const t = ctx.currentTime; onState ? tone(500, t, .14, {vol:.22, type:"sine", to:1100}) : tone(800, t, .12, {vol:.15, type:"sine", to:350}); },
    score(n){ if (!on()) return; const t = ctx.currentTime;
      [N.G4,N.C5,N.E5,N.G5].forEach((f,i)=>tone(f, t+i*.09, .2, {vol:.16, type:"square"}));
      [N.C5,N.E5,N.G5,N.C6].forEach(f=>tone(f, t+.38, .7, {vol:.09, type:"sawtooth"}));
      for (let i=0;i<Math.min(n,4)*2;i++) bell(N.E6*(1+i%3*.12), t+.4+i*.08, .1, .5); jingle(t+.4, 6, .1); },
    nobody(){ if (!on()) return; const t = ctx.currentTime; // wah-wah-wah-waaah
      [[392,.28],[370,.28],[349,.28],[330,.9]].forEach(([f,d],i)=>{ const st = t+i*.32;
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain();
        o.type="sawtooth"; o.frequency.value=f/2; lp.type="lowpass"; lp.frequency.value=900;
        lfo.frequency.value = i===3 ? 6 : 0; lg.gain.value = 6; lfo.connect(lg); lg.connect(o.frequency);
        g.gain.setValueAtTime(.0001,st); g.gain.exponentialRampToValueAtTime(.22,st+.04); g.gain.setValueAtTime(.22,st+d-.08); g.gain.exponentialRampToValueAtTime(.0001,st+d);
        o.connect(lp); lp.connect(g); g.connect(master); o.start(st); lfo.start(st); o.stop(st+d+.05); lfo.stop(st+d+.05); }); },
    start(){ if (!on()) return; const t = ctx.currentTime, q = .17; // "Jingle Bells" opening phrase (public domain)
      const mel = [[N.E5,1],[N.E5,1],[N.E5,2],[N.E5,1],[N.E5,1],[N.E5,2],[N.E5,1],[N.G5,1],[N.C5,1.5],[N.D5,.5],[N.E5,3]];
      let x = 0; mel.forEach(([f,l]) => { bell(f, t+x*q, .2, Math.max(.35,l*q*1.6)); x += l; });
      for (let i=0;i<16;i+=2) jingle(t+i*q, 3, .07); },
    wclick(i){ if (!on()) return; const t = ctx.currentTime; noise(t, .03, {vol:.25, type:"highpass", f:3000}); tone(1400+(i%2)*200, t, .04, {vol:.08, type:"square"}); },
    wheelLand(good){ if (!on()) return; const t = ctx.currentTime; tone(110, t, .5, {vol:.35, to:55}); noise(t, .6, {vol:.2, type:"lowpass", f:600});
      if (good) { [N.C5,N.E5,N.G5,N.C6].forEach((f,i)=>tone(f, t+.15+i*.08, .25, {vol:.14, type:"square"})); jingle(t+.4, 8, .12); }
      else setTimeout(()=>this.nobody(), 250); },
    swoosh(){ if (!on()) return; noise(ctx.currentTime, .25, {vol:.12, f:3000, to:500, q:.9}); },
    blip(){ if (!on()) return; tone(N.C6, ctx.currentTime, .1, {vol:.15, type:"triangle"}); },
    podium(){ if (!on()) return; const t = ctx.currentTime; this.drumroll(1.1);
      setTimeout(()=>{ if (!on()) return; const s = ctx.currentTime; noise(s, 1.2, {vol:.25, type:"highpass", f:4500});
        [[N.C5,0,.15],[N.C5,.15,.15],[N.C5,.3,.15],[N.C5,.45,.45],[N.A5/1.26,.9,.45],[N.D5,1.35,.45],[N.C5,1.8,.3],[N.D5,2.1,.15],[N.C5*1.26,2.25,1.2]]
          .forEach(([f,o,d])=>{ tone(f, s+o, d, {vol:.14, type:"square"}); tone(f/2, s+o, d, {vol:.08, type:"sawtooth"}); });
        jingle(s+2.25, 10, .1); }, 1150); },
  };
})();
