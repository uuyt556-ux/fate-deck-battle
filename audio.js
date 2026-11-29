/* ===================== 사운드 (Web Audio) ===================== */
const SFX = (() => {
  let ctx = null;
  let muted = false;
  try { muted = localStorage.getItem('fateDeckMute') === '1'; } catch(e){}

  function ensure(){
    if(!ctx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return null;
      ctx = new AC();
    }
    if(ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, when, slideTo){
    const c = ensure(); if(!c || muted) return;
    const t0 = c.currentTime + (when||0);
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if(slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30,slideTo), t0+dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol||0.08, t0+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0+dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0+dur+0.02);
  }
  function noise(dur, freq, vol, when, type){
    const c = ensure(); if(!c || muted) return;
    const t0 = c.currentTime + (when||0);
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for(let i=0;i<len;i++) d[i] = (Math.random()*2-1) * Math.pow(1-i/len, 2.2);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = type||'bandpass'; f.frequency.value = freq||900; f.Q.value = 0.9;
    const g = c.createGain(); g.gain.value = vol||0.15;
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(t0);
  }
  const lib = {
    select(){ tone(760, .06, 'triangle', .05); },
    card(){ noise(.16, 1500, .1, 0, 'highpass'); tone(520, .08, 'triangle', .04, .02, 700); },
    hit(){ noise(.22, 420, .26); tone(110, .16, 'square', .05, 0, 60); },
    heavy(){ noise(.3, 240, .3); tone(80, .25, 'sawtooth', .06, 0, 40); },
    block(){ tone(320, .12, 'square', .05, 0, 200); noise(.1, 700, .08); },
    draw(){ tone(880, .05, 'sine', .035, 0, 1100); },
    heal(){ tone(520, .16, 'sine', .05, 0, 780); tone(780, .2, 'sine', .04, .1); },
    buff(){ tone(400, .18, 'triangle', .05, 0, 720); },
    debuff(){ tone(420, .2, 'sawtooth', .045, 0, 200); },
    coin(){ tone(1180, .07, 'triangle', .06); tone(1560, .1, 'triangle', .05, .06); },
    no(){ tone(180, .1, 'square', .05, 0, 140); },
    turn(){ tone(300, .14, 'sine', .05, 0, 220); },
    win(){ [523,659,784,1046].forEach((f,i)=>tone(f, .3, 'triangle', .06, i*0.1)); },
    lose(){ [392,330,262,196].forEach((f,i)=>tone(f, .4, 'sawtooth', .05, i*0.14)); },
    roar(){ noise(.6, 160, .3, 0, 'lowpass'); tone(70, .6, 'sawtooth', .09, 0, 40); },
    relic(){ [660,880,1320].forEach((f,i)=>tone(f,.25,'sine',.05,i*0.08)); },
  };
  return {
    play(name){ if(muted) return; try{ (lib[name]||(()=>{}))(); }catch(e){} },
    isMuted(){ return muted; },
    setMuted(v){
      muted = !!v;
      try{ localStorage.setItem('fateDeckMute', muted?'1':'0'); }catch(e){}
      if(!muted) ensure();
    },
    toggle(){ this.setMuted(!muted); return muted; }
  };
})();
