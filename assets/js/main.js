const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav a');
function closeMenu(){nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Abrir menu');document.body.classList.remove('menu-open')}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open);document.body.classList.toggle('menu-open',open)});
navLinks.forEach(link=>link.addEventListener('click',closeMenu));
window.addEventListener('resize',()=>{if(window.innerWidth>700)closeMenu()});

const searchInput=document.getElementById('product-search');
const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.product-card')];
const emptyState=document.getElementById('empty-state');
let activeFilter='todos';
function filterProducts(){
  const term=searchInput.value.trim().toLocaleLowerCase('pt-BR');
  let visible=0;
  cards.forEach(card=>{
    const categoryMatch=activeFilter==='todos'||card.dataset.category===activeFilter;
    const textMatch=card.dataset.name.toLocaleLowerCase('pt-BR').includes(term);
    const show=categoryMatch&&textMatch;
    card.hidden=!show;
    if(show)visible++;
  });
  emptyState.hidden=visible!==0;
}
searchInput.addEventListener('input',filterProducts);
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.remove('active'));
  button.classList.add('active');activeFilter=button.dataset.filter;filterProducts();
}));

const backTop=document.getElementById('back-top');
window.addEventListener('scroll',()=>backTop.classList.toggle('visible',window.scrollY>500),{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

document.querySelectorAll('img').forEach(img=>{
  img.addEventListener('error',()=>{
    img.style.display='none';
    const parent=img.parentElement;
    if(parent && !parent.querySelector('.image-fallback')){
      const fallback=document.createElement('div');fallback.className='image-fallback';
      fallback.textContent='Vila Premium';parent.appendChild(fallback);
    }
  },{once:true});
});

function initAnimations(){
  if(!window.gsap||!window.ScrollTrigger)return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero-copy .eyebrow',{y:18,opacity:0,duration:.7,ease:'power2.out'});
  gsap.from('.hero h1',{y:35,opacity:0,duration:1,delay:.12,ease:'power3.out'});
  gsap.from('.hero-copy>p,.hero-actions,.hero-note',{y:20,opacity:0,duration:.75,delay:.35,stagger:.12,ease:'power2.out'});
  gsap.utils.toArray('.about-copy,.section-heading,.product-card,.benefit-grid article,.contact-card,.quote-card').forEach((el,i)=>{
    gsap.from(el,{y:28,opacity:0,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.from('.offer-card',{y:35,opacity:0,duration:.7,stagger:.13,ease:'power2.out',scrollTrigger:{trigger:'.offer-cards',start:'top 85%',once:true}});
}
window.addEventListener('load',initAnimations);
