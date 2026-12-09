// Closing: full-bleed wordmark (ref: jeppesen.dev, in its Clash Grotesk).
export function initClosing({ reduce }) {
  const sec = document.getElementById('contato');
  const wm = sec.querySelector('.wm'), span = wm.firstElementChild;
  const fit = () => {
    span.style.fontSize = '100px';
    span.style.fontSize = `${(100 * wm.clientWidth) / span.getBoundingClientRect().width}px`;
  };
  fit();
  addEventListener('resize', fit);
  document.fonts.load('700 100px "Clash Grotesk"').catch(() => {}).finally(() => { fit(); ScrollTrigger.refresh(); });
  if (!reduce) gsap.from(span, { yPercent: 60, ease: 'none', scrollTrigger: { trigger: wm, start: 'top bottom', end: 'bottom bottom', scrub: true } });
}
