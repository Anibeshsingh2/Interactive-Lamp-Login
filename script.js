// ===== EDIT HERE =====
let NAME = "Shubham";  // e.g. "Priya"
const FROM = "Jodhpur";  // e.g. "Rahul"
// =====================
const $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function personalise(){
  let n = NAME; try { n = decodeURIComponent(location.hash.slice(1)).replace(/-/g,' ') || NAME } catch {}
  $('title').textContent = 'Merry Christmas' + (n ? ', ' + n : '');
  $('dear').textContent = n ? 'Dear ' + n : 'My wish for you';
}
personalise(); addEventListener('hashchange', personalise);
if (FROM) $('msg').append(' — With love, ' + FROM);

const colors = ['#ff4d5e','#ffd95e','#4fd1ff','#6dff9c','#ff8ae2'];
for (let i = 0; i < 16; i++) { const b = document.createElement('i'); b.style.cssText = `--c:${colors[i%5]};--d:${i%4*.3}s`; $('lights').append(b) }
[[370,135],[432,150],[345,215],[405,232],[462,222],[320,300],[380,325],[442,310],[492,322]].forEach(([x,y],i) => {
  const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
  Object.entries({cx:x,cy:y,r:10,fill:colors[i%5],class:'orn'}).forEach(a => c.setAttribute(...a)); $('balls').append(c);
});

const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold:.2});
document.querySelectorAll('figure').forEach(f => io.observe(f));

// Sharp (high-DPI) snow and sparkles
const cv = $('fx'), g = cv.getContext('2d'); let W, H, flakes, sparks = [];
function size(){
  const d = devicePixelRatio || 1; W = innerWidth; H = innerHeight;
  cv.width = W*d; cv.height = H*d; g.setTransform(d,0,0,d,0,0);
  flakes = Array.from({length: Math.min(180, W/5)}, () => ({x:Math.random()*W, y:Math.random()*H, r:Math.random()*2.6+.8, p:Math.random()*7}));
}
function draw(t){
  g.clearRect(0,0,W,H); g.fillStyle = '#fff'; g.globalAlpha = .85;
  for (const f of flakes) { f.y += f.r*.35; f.x += Math.sin(t/1200+f.p)*.4; if (f.y > H) f.y = -5; g.beginPath(); g.arc(f.x,f.y,f.r,0,7); g.fill() }
  sparks = sparks.filter(s => s.life > 0);
  for (const s of sparks) { s.x += s.vx; s.y += s.vy; s.vy += .05; s.life -= .012; g.globalAlpha = Math.max(0,s.life); g.fillStyle = s.c; g.beginPath(); g.arc(s.x,s.y,3,0,7); g.fill() }
  requestAnimationFrame(draw);
}
size(); addEventListener('resize', size); if (!still) requestAnimationFrame(draw);
function burst(){
  const x = W*(.2+Math.random()*.6), y = H*(.15+Math.random()*.35);
  for (let i = 0; i < 70; i++) { const a = Math.random()*7, v = Math.random()*5+1; sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,c:colors[i%5]}) }
}
$('wish').onclick = () => { $('letter').scrollIntoView({behavior: still?'auto':'smooth', block:'center'}); if (!still) [0,350,700,1100].forEach(d => setTimeout(burst,d)) };

// Jingle Bells (traditional, 1857), synthesised in the browser
let audio;
$('music').onclick = () => {
  if (audio) { audio.close(); audio = null; $('music').textContent = '🔔 Play jingle'; return }
  audio = new (window.AudioContext || window.webkitAudioContext)(); $('music').textContent = '⏸ Stop jingle';
  const E=659, F=698, G=784, C=523, D=587;
  const tune = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[F,1],[D,1],[C,4]];
  let t = audio.currentTime + .05;
  for (const [f,n] of tune) {
    const o = audio.createOscillator(), v = audio.createGain(); o.type = 'triangle'; o.frequency.value = f;
    v.gain.setValueAtTime(.2,t); v.gain.exponentialRampToValueAtTime(.001,t+n*.24);
    o.connect(v).connect(audio.destination); o.start(t); o.stop(t+n*.24); t += n*.25;
  }
  const mine = audio; setTimeout(() => { if (audio === mine) $('music').click() }, (t - audio.currentTime)*1000);
};