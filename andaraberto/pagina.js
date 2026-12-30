const hora = document.querySelector('#hora');
const fachada = document.querySelector('#fachada');
const relogio = document.querySelector('output');
const visitar = document.querySelector('#visitar');

// Só baixar os horários que a pessoa escolher. Trocar a foto após decodificá-la
// evita piscar e impede que um pedido antigo substitua a última escolha.
function mostrarHora() {
  const t = hora.valueAsNumber;
  const texto = [Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');
  relogio.value = texto;
  hora.setAttribute('aria-valuetext',texto);
  hora.parentElement.style.setProperty('--p',`${100*(t-hora.min)/(hora.max-hora.min)}%`);
  const destino = new URL(visitar.href);
  destino.searchParams.set('t',t);
  visitar.href=destino.href;
  const foto = new Image();
  foto.src = `./luz-do-dia/${t}.webp?previa=3`;
  foto.decode().then(()=>{
    if (hora.valueAsNumber === t) fachada.src=foto.src;
  }).catch(()=>{
    if (hora.valueAsNumber === t) relogio.value='Sem rede';
  });
}
document.querySelector('.horario').hidden=false;
hora.addEventListener('input',mostrarHora);
window.addEventListener('pageshow',mostrarHora);

const tela = document.querySelector('.tela');
const captura = tela.querySelector('img');
for (const link of document.querySelectorAll('[data-tela]')) {
  function destacar() {
    document.querySelector('.atual').classList.remove('atual');
    link.classList.add('atual');
    tela.href=link.href;
    captura.src=`./${link.dataset.tela}.webp?previa=3`;
    captura.alt=`Abrir em 3D: ${link.querySelector('strong').textContent}`;
  }
  link.addEventListener('pointerenter',e=>{ if(e.pointerType==='mouse') destacar() });
  link.addEventListener('focus',destacar);
}

const filme=document.querySelector('video');
const movimento=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelector('.assistir').addEventListener('click',event=>{
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState(null,'','#trailer');
  filme.focus({preventScroll:true});
  filme.scrollIntoView({block:'center',behavior:movimento.matches?'instant':'smooth'});
  filme.play().catch(()=>{}); // Os controles nativos continuam disponíveis.
});
new IntersectionObserver(([entry])=>{
  if (!entry.isIntersecting && !document.fullscreenElement && !filme.webkitDisplayingFullscreen) filme.pause();
}).observe(filme);
