import { SlideData, PresentationBrief, TemplateConfig } from './presentation-types'
import { getTemplate } from './templates'

interface RenderOptions {
  template: string
  accentColor: string
  slideCount: number
  durationPerSlide: number
  animationStyle: 'fade' | 'slide' | 'zoom' | 'none'
  layoutDensity: 'compact' | 'balanced' | 'spacious'
}

export function populateSlides(
  slides: SlideData[],
  brief: PresentationBrief,
  options: RenderOptions
): string {
  const T = getTemplate(options.template)
  const accent = options.accentColor
  const padding = { compact: '48px 64px', balanced: '64px 88px', spacious: '80px 112px' }[options.layoutDensity]

  const animCSS = {
    fade: `@keyframes slideEnter { from { opacity:0 } to { opacity:1 } }
           @keyframes slideExit  { from { opacity:1 } to { opacity:0 } }`,
    slide: `@keyframes slideEnter { from { opacity:0; transform:translateX(50px) } to { opacity:1; transform:translateX(0) } }
            @keyframes slideExit  { from { opacity:1; transform:translateX(0) } to { opacity:0; transform:translateX(-50px) } }`,
    zoom: `@keyframes slideEnter { from { opacity:0; transform:scale(0.95) } to { opacity:1; transform:scale(1) } }
           @keyframes slideExit  { from { opacity:1; transform:scale(1) } to { opacity:0; transform:scale(1.05) } }`,
    none: `@keyframes slideEnter { from { opacity:1 } to { opacity:1 } }
           @keyframes slideExit  { from { opacity:1 } to { opacity:0 } }`,
  }[options.animationStyle]

  const fontUrl = T.fontDisplay.includes('JetBrains')
    ? 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap'

  const slidesHTML = slides.map((slide, idx) => renderSlide(slide, idx, slides.length, T, accent, padding)).join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${brief.title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="${fontUrl}" rel="stylesheet"/>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;background:${T.bg};overflow:hidden;font-family:${T.fontBody};color:${T.text};}
${animCSS}
.deck{position:relative;width:100%;height:100%;}
.slide{
  position:absolute;inset:0;
  display:flex;align-items:center;justify-content:center;
  opacity:0;pointer-events:none;
  background:${T.slideGradient};
  overflow:hidden;
}
.slide.active{
  opacity:1;pointer-events:all;
  animation:slideEnter 0.5s cubic-bezier(0.22,1,0.36,1) forwards;
}
.slide.exiting{
  animation:slideExit 0.35s ease-in forwards;
  pointer-events:none;
}
.slide-content{width:100%;max-height:100%;overflow:hidden;}
.progress-bar{
  position:fixed;top:0;left:0;height:3px;
  background:linear-gradient(90deg,${accent},${T.accent2});
  transition:width 0.4s ease;z-index:50;
  box-shadow:0 0 12px ${accent}80;
}
.controls{
  position:fixed;bottom:28px;left:50%;transform:translateX(-50%);
  display:flex;align-items:center;gap:8px;z-index:50;
  opacity:0;transition:opacity 0.3s;
}
body:hover .controls{opacity:1;}
.ctrl-btn{
  width:40px;height:40px;border-radius:50%;
  background:rgba(255,255,255,0.09);
  border:1px solid rgba(255,255,255,0.14);
  color:${T.text};cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  transition:all 0.2s;backdrop-filter:blur(12px);
  font-size:0.9rem;
}
.ctrl-btn:hover{background:rgba(255,255,255,0.16);border-color:${accent};box-shadow:0 0 16px ${accent}50;}
.slide-counter{
  padding:6px 16px;border-radius:100px;
  background:rgba(255,255,255,0.09);
  border:1px solid rgba(255,255,255,0.12);
  font-size:0.7rem;color:${T.textMuted};
  font-family:'DM Sans',sans-serif;
  backdrop-filter:blur(12px);letter-spacing:0.5px;
}
.slide-num{
  position:absolute;bottom:20px;right:24px;
  font-size:0.65rem;color:${T.textMuted};
  font-family:'DM Sans',sans-serif;letter-spacing:1px;opacity:0.5;
}
.notes-btn{
  position:absolute;bottom:16px;left:20px;
  width:28px;height:28px;border-radius:50%;
  background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
  cursor:pointer;display:flex;align-items:center;justify-content:center;
  font-size:0.7rem;opacity:0;transition:opacity 0.2s;
}
body:hover .notes-btn{opacity:1;}
.notes-popup{
  position:fixed;bottom:80px;left:20px;
  background:rgba(10,10,20,0.95);border:1px solid rgba(255,255,255,0.1);
  backdrop-filter:blur(20px);border-radius:10px;padding:14px 18px;
  max-width:360px;font-size:0.8rem;line-height:1.5;color:${T.textMuted};
  display:none;z-index:60;
}
.fs-btn{
  position:fixed;top:18px;right:18px;
  padding:6px 14px;border-radius:6px;
  background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);
  color:${T.textMuted};cursor:pointer;font-size:0.7rem;
  opacity:0;transition:opacity 0.2s;font-family:'DM Sans',sans-serif;
  backdrop-filter:blur(12px);
}
body:hover .fs-btn{opacity:1;}
.context-img{width:100%;height:100%;object-fit:cover;border-radius:${T.radius};border:1px solid ${T.borderColor};}
.accent-line{width:48px;height:3px;background:linear-gradient(90deg,${accent},${T.accent2});border-radius:2px;margin-bottom:1.5rem;}
</style>
</head>
<body>
<div class="progress-bar" id="prog"></div>
<div class="deck">${slidesHTML}</div>
<div class="controls">
  <button class="ctrl-btn" onclick="prev()">←</button>
  <button class="ctrl-btn" id="play-btn" onclick="togglePlay()">⏸</button>
  <div class="slide-counter" id="counter">1 / ${slides.length}</div>
  <button class="ctrl-btn" onclick="next()">→</button>
</div>
<button class="fs-btn" onclick="toggleFS()">⛶ Fullscreen</button>
<div class="notes-popup" id="notes-popup"></div>
<script>
var cur=0,tot=${slides.length},playing=${options.durationPerSlide > 0},dur=${options.durationPerSlide * 1000},timer=null;
var els=document.querySelectorAll('.slide');
var notes=[${slides.map(s => `"${(s.speakerNotes || '').replace(/"/g, '\\"')}"`).join(',')}];
function show(n){
  var prev=cur;
  els[prev].classList.add('exiting');
  setTimeout(()=>{els[prev].classList.remove('active','exiting');},380);
  cur=(n+tot)%tot;
  els[cur].classList.add('active');
  document.getElementById('prog').style.width=((cur+1)/tot*100)+'%';
  document.getElementById('counter').textContent=(cur+1)+' / '+tot;
  document.getElementById('notes-popup').style.display='none';
}
function next(){show(cur+1);}
function prev(){show(cur-1);}
function togglePlay(){
  playing=!playing;
  document.getElementById('play-btn').textContent=playing?'⏸':'⏵';
  if(playing)timer=setInterval(next,dur);
  else{clearInterval(timer);timer=null;}
}
function toggleFS(){if(!document.fullscreenElement)document.documentElement.requestFullscreen();else document.exitFullscreen();}
function showNotes(idx){
  var p=document.getElementById('notes-popup');
  if(p.style.display==='block'){p.style.display='none';return;}
  p.textContent=notes[idx]||'No speaker notes.';
  p.style.display='block';
}
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();next();}
  if(e.key==='ArrowLeft'){e.preventDefault();prev();}
  if(e.key==='f')toggleFS();
  if(e.key==='Escape')document.getElementById('notes-popup').style.display='none';
});
els[0].classList.add('active');
document.getElementById('prog').style.width=(1/tot*100)+'%';
if(playing&&dur>0){timer=setInterval(next,dur);}
<\/script>
</body>
</html>`
}

function renderSlide(
  slide: SlideData,
  idx: number,
  total: number,
  T: TemplateConfig,
  accent: string,
  padding: string
): string {
  const notesBtn = slide.speakerNotes
    ? `<button class="notes-btn" onclick="showNotes(${idx})">N</button>`
    : ''

  let inner = ''
  switch (slide.type) {
    case 'cover':   inner = renderCover(slide, T, accent);   break
    case 'section': inner = renderSection(slide, T, accent); break
    case 'stats':   inner = renderStats(slide, T, accent);   break
    case 'quote':   inner = renderQuote(slide, T, accent);   break
    case 'timeline':inner = renderTimeline(slide, T, accent);break
    case 'grid':    inner = renderGrid(slide, T, accent);    break
    case 'closing': inner = renderClosing(slide, T, accent); break
    default:        inner = renderContent(slide, T, accent)
  }

  return `<section class="slide" data-idx="${idx}">
    <div class="slide-content" style="padding:${padding};">${inner}</div>
    <div class="slide-num">${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</div>
    ${notesBtn}
  </section>`
}

function renderCover(s: SlideData, T: TemplateConfig, accent: string): string {
  return `<div style="text-align:center;max-width:800px;margin:0 auto;">
    <div style="display:inline-flex;align-items:center;gap:8px;background:${accent}18;border:1px solid ${accent}30;
         color:${accent};padding:6px 18px;border-radius:100px;font-size:0.75rem;font-family:'DM Sans',sans-serif;
         letter-spacing:2px;text-transform:uppercase;margin-bottom:2.5rem;">${s.accentTag || 'Presentation'}</div>
    <h1 style="font-family:${T.fontDisplay};font-size:clamp(3rem,6vw,${T.headingSize});font-weight:700;
         line-height:1.0;letter-spacing:-2px;color:${T.text};margin-bottom:1.5rem;">${s.heading}</h1>
    ${s.subheading ? `<p style="font-size:clamp(1rem,2vw,1.3rem);color:${T.textMuted};max-width:560px;margin:0 auto 3rem;line-height:1.6;">${s.subheading}</p>` : ''}
    <div style="width:48px;height:2px;background:linear-gradient(90deg,${accent},${T.accent2});border-radius:1px;margin:0 auto;"></div>
  </div>`
}

function renderSection(s: SlideData, T: TemplateConfig, accent: string): string {
  return `<div style="display:flex;align-items:flex-end;height:100%;max-width:900px;width:100%;">
    <div style="border-left:4px solid ${accent};padding-left:2.5rem;">
      <div style="font-size:0.7rem;letter-spacing:4px;text-transform:uppercase;color:${accent};
           font-family:'DM Sans',sans-serif;margin-bottom:1rem;">${s.accentTag || 'Chapter'}</div>
      <h2 style="font-family:${T.fontDisplay};font-size:clamp(2.5rem,5vw,4.5rem);font-weight:700;
           color:${T.text};line-height:1.0;letter-spacing:-2px;">${s.heading}</h2>
      ${s.subheading ? `<p style="color:${T.textMuted};margin-top:1rem;font-size:1.1rem;max-width:480px;">${s.subheading}</p>` : ''}
    </div>
  </div>`
}

function renderStats(s: SlideData, T: TemplateConfig, accent: string): string {
  const stat = s.stat || { value: '—', label: '', context: '' }
  return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center;width:100%;max-width:1000px;margin:0 auto;">
    <div>
      <div class="accent-line"></div>
      <h2 style="font-family:${T.fontDisplay};font-size:clamp(2rem,3.5vw,2.8rem);font-weight:700;
           color:${T.text};margin-bottom:1.25rem;line-height:1.1;">${s.heading}</h2>
      <p style="color:${T.textMuted};font-size:1rem;line-height:1.7;">${s.bodyText || ''}</p>
    </div>
    <div style="text-align:center;padding:3rem;background:linear-gradient(135deg,${accent}15,${accent}08);
         border:1px solid ${accent}25;border-radius:${T.radius};">
      <div style="font-family:${T.fontDisplay};font-size:clamp(4rem,7vw,6rem);font-weight:700;
           color:${accent};line-height:1;margin-bottom:0.5rem;">${stat.value}</div>
      <div style="font-size:1rem;color:${T.textMuted};font-weight:500;">${stat.label}</div>
      ${stat.context ? `<div style="font-size:0.8rem;color:${T.textMuted};opacity:0.6;margin-top:0.5rem;">${stat.context}</div>` : ''}
    </div>
  </div>`
}

function renderQuote(s: SlideData, T: TemplateConfig, accent: string): string {
  return `<div style="max-width:720px;margin:0 auto;text-align:center;">
    <div style="width:48px;height:1px;background:${accent};margin:0 auto 2.5rem;"></div>
    <blockquote style="font-family:${T.fontDisplay};font-size:clamp(1.6rem,3vw,2.6rem);
         font-style:italic;line-height:1.4;color:${T.text};font-weight:400;margin-bottom:2.5rem;">
      "${s.quote || s.heading}"
    </blockquote>
    ${s.quoteAuthor ? `
    <div style="display:flex;align-items:center;justify-content:center;gap:12px;">
      <div style="width:28px;height:1px;background:${accent};"></div>
      <span style="font-size:0.85rem;color:${accent};font-family:'DM Sans',sans-serif;font-weight:500;letter-spacing:1px;text-transform:uppercase;">${s.quoteAuthor}</span>
      <div style="width:28px;height:1px;background:${accent};"></div>
    </div>` : ''}
  </div>`
}

function renderTimeline(s: SlideData, T: TemplateConfig, accent: string): string {
  const items = s.timelineItems || []
  return `<div style="max-width:900px;width:100%;margin:0 auto;">
    <div class="accent-line"></div>
    <h2 style="font-family:${T.fontDisplay};font-size:clamp(2rem,3.5vw,3rem);font-weight:700;
         color:${T.text};margin-bottom:3rem;letter-spacing:-1px;">${s.heading}</h2>
    <div style="position:relative;padding-left:2rem;">
      <div style="position:absolute;left:0;top:0;bottom:0;width:1px;background:linear-gradient(to bottom,${accent},transparent);"></div>
      ${items.map(item => `
        <div style="position:relative;padding-bottom:2rem;padding-left:2rem;">
          <div style="position:absolute;left:-4.5px;top:4px;width:10px;height:10px;border-radius:50%;
               background:${accent};box-shadow:0 0 12px ${accent}66;"></div>
          <div style="font-size:0.7rem;letter-spacing:2px;color:${accent};font-family:'DM Sans',sans-serif;
               margin-bottom:4px;text-transform:uppercase;">${item.year}</div>
          <div style="color:${T.text};font-size:1rem;line-height:1.5;">${item.event}</div>
        </div>`).join('')}
    </div>
  </div>`
}

function renderGrid(s: SlideData, T: TemplateConfig, accent: string): string {
  const points = (s.bulletPoints || []).slice(0, 4)
  const icons = ['01', '02', '03', '04']
  return `<div style="max-width:900px;width:100%;margin:0 auto;">
    <div class="accent-line"></div>
    <h2 style="font-family:${T.fontDisplay};font-size:clamp(2rem,3.5vw,3rem);font-weight:700;
         color:${T.text};margin-bottom:2.5rem;letter-spacing:-1px;">${s.heading}</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;">
      ${points.map((pt, i) => `
        <div style="padding:2rem;background:${accent}0a;border:1px solid ${accent}20;border-radius:${T.radius};
             position:relative;overflow:hidden;">
          <div style="font-family:${T.fontDisplay};font-size:3.5rem;font-weight:700;
               color:${accent};opacity:0.1;position:absolute;top:8px;right:16px;line-height:1;">${icons[i]}</div>
          <div style="font-size:0.65rem;letter-spacing:3px;color:${accent};font-family:'DM Sans',sans-serif;
               margin-bottom:0.75rem;text-transform:uppercase;">${icons[i]}</div>
          <div style="color:${T.text};font-size:0.95rem;line-height:1.6;">${pt}</div>
        </div>`).join('')}
    </div>
  </div>`
}

function renderContent(s: SlideData, T: TemplateConfig, accent: string): string {
  const isRight = s.layout === 'split-right'
  const hasBullets = (s.bulletPoints || []).length > 0
  const hasContextImg = s.contextImageUrl

  if ((s.layout === 'split-left' || s.layout === 'split-right') && hasBullets) {
    const textCol = `<div>
      <div class="accent-line"></div>
      ${s.accentTag ? `<div style="font-size:0.7rem;letter-spacing:3px;text-transform:uppercase;
           color:${accent};font-family:'DM Sans',sans-serif;margin-bottom:0.75rem;">${s.accentTag}</div>` : ''}
      <h2 style="font-family:${T.fontDisplay};font-size:clamp(1.8rem,3vw,2.8rem);font-weight:700;
           color:${T.text};margin-bottom:1rem;line-height:1.1;letter-spacing:-1px;">${s.heading}</h2>
      ${s.bodyText ? `<p style="color:${T.textMuted};font-size:0.95rem;line-height:1.7;margin-bottom:1.5rem;">${s.bodyText}</p>` : ''}
    </div>`
    const listCol = `<div style="display:flex;flex-direction:column;gap:14px;">
      ${(s.bulletPoints || []).map(bp => `
        <div style="display:flex;gap:14px;align-items:flex-start;
             padding:14px 18px;background:${accent}08;border:1px solid ${accent}18;border-radius:${T.radius};">
          <div style="width:6px;height:6px;border-radius:50%;background:${accent};
               flex-shrink:0;margin-top:6px;"></div>
          <span style="color:${T.text};font-size:0.9rem;line-height:1.5;">${bp}</span>
        </div>`).join('')}
    </div>`
    return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;width:100%;max-width:1000px;margin:0 auto;">
      ${isRight ? listCol + textCol : textCol + listCol}
    </div>`
  }

  if (s.layout === 'asymmetric' && hasContextImg) {
    return `<div style="display:grid;grid-template-columns:1.2fr 0.8fr;gap:3rem;align-items:center;width:100%;max-width:1000px;margin:0 auto;">
      <div>
        <div class="accent-line"></div>
        <h2 style="font-family:${T.fontDisplay};font-size:clamp(1.8rem,3vw,2.8rem);font-weight:700;
             color:${T.text};margin-bottom:1rem;line-height:1.1;letter-spacing:-1px;">${s.heading}</h2>
        ${s.bodyText ? `<p style="color:${T.textMuted};font-size:0.95rem;line-height:1.7;">${s.bodyText}</p>` : ''}
      </div>
      <div style="height:320px;background:${accent}10;border:1px solid ${accent}20;border-radius:${T.radius};overflow:hidden;">
        <img src="${s.contextImageUrl}" alt="Context" class="context-img" style="width:100%;height:100%;object-fit:cover;" />
      </div>
    </div>`
  }

  return `<div style="max-width:860px;width:100%;margin:0 auto;">
    <div class="accent-line"></div>
    ${s.accentTag ? `<div style="font-size:0.7rem;letter-spacing:3px;text-transform:uppercase;
         color:${accent};font-family:'DM Sans',sans-serif;margin-bottom:0.75rem;">${s.accentTag}</div>` : ''}
    <h2 style="font-family:${T.fontDisplay};font-size:clamp(1.8rem,3vw,2.8rem);font-weight:700;
         color:${T.text};margin-bottom:${s.bodyText ? '1rem' : '1.5rem'};line-height:1.1;letter-spacing:-1px;">${s.heading}</h2>
    ${s.subheading ? `<p style="color:${accent};font-size:1rem;font-weight:500;margin-bottom:0.75rem;">${s.subheading}</p>` : ''}
    ${s.bodyText ? `<p style="color:${T.textMuted};font-size:1rem;line-height:1.7;margin-bottom:1.5rem;max-width:640px;">${s.bodyText}</p>` : ''}
    ${hasBullets ? `<div style="display:flex;flex-direction:column;gap:10px;max-width:700px;">
      ${(s.bulletPoints || []).map(bp => `
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="width:18px;height:18px;border-radius:50%;background:${accent}20;border:1px solid ${accent}40;
               flex-shrink:0;display:flex;align-items:center;justify-content:center;margin-top:2px;">
            <div style="width:5px;height:5px;border-radius:50%;background:${accent};"></div>
          </div>
          <span style="color:${T.text};font-size:0.95rem;line-height:1.5;">${bp}</span>
        </div>`).join('')}
    </div>` : ''}
  </div>`
}

function renderClosing(s: SlideData, T: TemplateConfig, accent: string): string {
  return `<div style="text-align:center;max-width:720px;margin:0 auto;">
    <div style="width:1px;height:60px;background:linear-gradient(to bottom,${accent},transparent);margin:0 auto 2.5rem;"></div>
    <h2 style="font-family:${T.fontDisplay};font-size:clamp(2.5rem,5vw,4.5rem);font-weight:700;
         color:${T.text};margin-bottom:1.5rem;letter-spacing:-2px;line-height:1.0;">${s.heading}</h2>
    ${s.bodyText ? `<p style="color:${T.textMuted};font-size:1.1rem;max-width:480px;margin:0 auto 2.5rem;line-height:1.7;">${s.bodyText}</p>` : ''}
    <div style="display:inline-flex;align-items:center;gap:10px;
         background:linear-gradient(135deg,${accent},${T.accent2});
         color:white;padding:14px 36px;border-radius:100px;
         font-family:'DM Sans',sans-serif;font-weight:600;font-size:1rem;">
      ${s.subheading || 'Thank you'}
    </div>
    <div style="margin-top:3rem;font-size:0.75rem;color:${T.textMuted};opacity:0.4;letter-spacing:1px;">${s.accentTag || ''}</div>
  </div>`
}
