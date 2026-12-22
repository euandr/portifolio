const dialog=document.querySelector('#booking'), form=document.querySelector('#booking-form'), confirmation=document.querySelector('#confirmation'), service=document.querySelector('#service'), barber=document.querySelector('#barber'), date=document.querySelector('#date'), time=document.querySelector('#time'), error=document.querySelector('#booking-error'), estimate=document.querySelector('#estimate');
const prices={'Corte de cabelo':45,'Barba':30,'Corte + barba':65,'Acabamento':20}, durations={'Corte de cabelo':40,'Barba':30,'Corte + barba':60,'Acabamento':15};
const localToday=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}; date.min=localToday();
function update(){const p=prices[service.value];estimate.textContent=p?'Valor estimado: R$ '+p+' · '+durations[service.value]+' min':'Selecione o serviço para ver o valor.';const old=time.value;time.innerHTML='<option value="">Selecione</option>';if(!date.value||[0,1].includes(new Date(date.value+'T12:00:00').getDay()))return;for(let min=540;min+(durations[service.value]||60)<=1140;min+=30){const v=String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0');if(date.value===localToday()&&new Date(date.value+'T'+v)<=new Date())continue;time.add(new Option(v,v));}if([...time.options].some(o=>o.value===old))time.value=old;}
function showBooking(s,b){form.reset();error.textContent='';form.hidden=false;confirmation.hidden=true;if(s)service.value=s;if(b)barber.value=b;update();dialog.showModal();}
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>showBooking(b.dataset.book,'')));
document.querySelectorAll('[data-barber]').forEach(b=>b.addEventListener('click',()=>showBooking('',b.dataset.barber)));
document.querySelector('#close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
service.onchange=update;date.onchange=()=>{error.textContent='';if([0,1].includes(new Date(date.value+'T12:00:00').getDay()))error.textContent='A barbearia não abre aos domingos e segundas.';update()};
form.onsubmit=e=>{e.preventDefault();if(!date.value||date.value<localToday()||[0,1].includes(new Date(date.value+'T12:00:00').getDay())||!time.value){error.textContent='Escolha uma data de terça a sábado e um horário válido.';return}document.querySelector('#summary').textContent='Olá! Gostaria de solicitar um agendamento na Traço.\n\nServiço: '+service.value+'\nProfissional: '+barber.value+'\nData: '+date.value.split('-').reverse().join('/')+'\nHorário: '+time.value+'\nValor estimado: R$ '+prices[service.value]+'\n\nPodem confirmar a disponibilidade?';form.hidden=true;confirmation.hidden=false;document.querySelector('#copy-status').textContent='';};
document.querySelector('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(document.querySelector('#summary').textContent);document.querySelector('#copy-status').textContent='Mensagem copiada.'}catch{document.querySelector('#copy-status').textContent='Selecione o texto acima para copiar manualmente.'}};
document.querySelector('#back').onclick=()=>{confirmation.hidden=true;form.hidden=false};
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#navlinks');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});

const themeToggle=document.querySelector('#theme-toggle');
function syncTheme(){const light=document.documentElement.dataset.theme==='light';const label=light?'Ativar tema escuro':'Ativar tema claro';themeToggle.setAttribute('aria-label',label);themeToggle.title=label;themeToggle.setAttribute('aria-pressed',String(light))}
syncTheme();themeToggle.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=theme;try{localStorage.setItem('traco-theme',theme)}catch(e){}syncTheme()});
menu.addEventListener('click',()=>menu.setAttribute('aria-label',nav.classList.contains('open')?'Fechar menu':'Abrir menu'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.setAttribute('aria-label','Abrir menu')));

const heroVideo=document.querySelector('#hero-video');
if(heroVideo){
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches){heroVideo.autoplay=false;heroVideo.pause();}
  motion.addEventListener('change',e=>{if(e.matches)heroVideo.pause();else heroVideo.play().catch(()=>{});});
}
