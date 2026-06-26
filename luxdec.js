/* Luxfrag - Carrossel "O que e decant"
   Injeta o bloco logo apos a .section-slider (somente na home). CSS escopado em #luxdec. */
(function(){
  function init(){
    if(document.getElementById('luxdec')) return;            // evita duplicar
    var slider = document.querySelector('.section-slider');  // so existe na home
    if(!slider) return;

    // fontes
    if(!document.getElementById('luxdec-fonts')){
      var lf=document.createElement('link');
      lf.id='luxdec-fonts'; lf.rel='stylesheet';
      lf.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Montserrat:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(lf);
    }

    // estilo escopado
    var css = `
#luxdec{--preto:#020407;--branco:#fff;--cinza:#758484;--navy:#0f3b6a;--navy-luz:#3a6ea5;--texto:#f2f4f6;--texto-suave:#9aa3a6;--borda:rgba(58,110,165,.22);--serif:'Agatho','Cormorant Garamond',Georgia,serif;--sans:'Montserrat',system-ui,Arial,sans-serif;font-family:var(--sans);color:var(--texto);max-width:1180px;margin:0 auto;padding:0 12px}
#luxdec *{box-sizing:border-box}
#luxdec .hero{position:relative;overflow:hidden;border-radius:22px;border:1px solid var(--borda);background:var(--preto)}
#luxdec .track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-ms-overflow-style:none}
#luxdec .track::-webkit-scrollbar{display:none}
#luxdec .banner{flex:0 0 100%;scroll-snap-align:start;min-height:460px;padding:60px 72px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;position:relative;background:radial-gradient(900px 440px at 50% -12%,rgba(15,59,106,.32),transparent 62%),radial-gradient(620px 360px at 50% 116%,rgba(58,110,165,.12),transparent 60%),var(--preto)}
#luxdec .content{position:relative;z-index:1;max-width:600px;margin:0 auto;display:flex;flex-direction:column;align-items:center}
#luxdec .eyebrow{display:inline-flex;align-items:center;gap:12px;font-size:11.5px;letter-spacing:.30em;text-transform:uppercase;color:var(--cinza);font-weight:600;margin-bottom:18px}
#luxdec .eyebrow::before,#luxdec .eyebrow::after{content:"";width:26px;height:1px}
#luxdec .eyebrow::before{background:linear-gradient(90deg,transparent,var(--navy-luz))}
#luxdec .eyebrow::after{background:linear-gradient(90deg,var(--navy-luz),transparent)}
#luxdec .banner h2{font-family:var(--serif);font-size:clamp(30px,4.4vw,46px);font-weight:500;line-height:1.1;color:var(--branco);letter-spacing:.4px;margin:0 0 16px;max-width:540px}
#luxdec .banner h2 b{color:var(--navy-luz);font-weight:600}
#luxdec .banner .lead{color:var(--texto-suave);font-size:16px;font-weight:300;margin:0 0 26px;max-width:440px}
#luxdec .bullets{list-style:none;margin:0 0 32px;padding:0;display:flex;flex-direction:column;align-items:center;gap:13px}
#luxdec .bullets li{display:inline-flex;align-items:center;gap:11px;font-size:15.5px;color:#dfe3e6;font-weight:400}
#luxdec .bullets li b{color:var(--branco);font-weight:600}
#luxdec .chk{flex-shrink:0;width:22px;height:22px;border-radius:50%;border:1px solid var(--borda);background:rgba(15,59,106,.18);display:flex;align-items:center;justify-content:center}
#luxdec .chk svg{width:12px;height:12px;stroke:var(--navy-luz);fill:none;stroke-width:2.4}
#luxdec .cta a{display:inline-block;background:var(--navy);border:1px solid rgba(58,110,165,.55);color:var(--branco);font-weight:600;font-size:13.5px;letter-spacing:.06em;text-transform:uppercase;padding:15px 38px;border-radius:999px;text-decoration:none;transition:background .3s ease,border-color .3s ease}
#luxdec .cta a:hover{background:#16538f;border-color:var(--navy-luz)}
#luxdec .arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:46px;height:46px;border-radius:50%;border:1px solid var(--borda);background:rgba(2,4,7,.6);color:var(--navy-luz);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .3s ease}
#luxdec .arrow:hover{background:var(--navy);color:var(--branco);border-color:var(--navy)}
#luxdec .arrow svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2}
#luxdec .prev{left:18px}#luxdec .next{right:18px}
#luxdec .dots{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);z-index:5;display:flex;gap:9px}
#luxdec .dot{width:8px;height:8px;border-radius:50%;background:rgba(117,132,132,.45);cursor:pointer;transition:all .3s ease;border:none;padding:0}
#luxdec .dot.active{background:var(--navy-luz);width:26px;border-radius:8px}
@media (max-width:768px){#luxdec .banner{padding:54px 40px}}
@media (max-width:640px){#luxdec{padding:0}#luxdec .hero{border-radius:0}#luxdec .banner{padding:52px 22px 66px;min-height:500px}#luxdec .banner h2{font-size:clamp(26px,7vw,33px)}#luxdec .arrow{width:38px;height:38px}#luxdec .prev{left:8px}#luxdec .next{right:8px}}
`;
    var st=document.createElement('style'); st.id='luxdec-style'; st.textContent=css; document.head.appendChild(st);

    var chk='<span class="chk"><svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 6"/></svg></span>';
    function banner(eye,h,lead,b,cta){
      var lis=b.map(function(x){return '<li>'+chk+'<span>'+x+'</span></li>';}).join('');
      return '<div class="banner"><div class="content"><div class="eyebrow">'+eye+'</div>'+
             '<h2>'+h+'</h2><p class="lead">'+lead+'</p><ul class="bullets">'+lis+'</ul>'+
             '<span class="cta"><a href="'+cta.href+'">'+cta.txt+'</a></span></div></div>';
    }

    var html='<div class="hero"><div class="track">'+
      banner('O que e decant','O mesmo perfume de luxo, <b>sem pagar o frasco inteiro</b>',
        'Decant e o perfume importado original em frascos menores.',
        ['Mesma marca e <b>mesma fragrancia</b>','Em <b>2, 5 e 10ml</b>','Qualidade <b>igual a do frasco original</b>'],
        {txt:'Ver decants',href:'/decants-masculinos'})+
      banner('Como funciona','Como funciona <b>em 3 passos</b>',
        'Simples assim, do primeiro clique ate o seu cheiro favorito.',
        ['<b>Escolha</b> suas fragrancias','<b>Use por dias</b> e sinta na pele','<b>Encontre</b> a que e a sua cara'],
        {txt:'Explorar fragrancias',href:'/decants-masculinos'})+
      banner('Por que vale a pena','Use perfume de luxo <b>gastando menos</b>',
        'No lugar de apostar caro num frasco, voce experimenta primeiro.',
        ['Experimente antes de <b>comprar o frasco</b>','Um cheiro <b>para cada ocasiao</b>','Compre o frasco <b>so quando tiver certeza</b>'],
        {txt:'Montar meu kit',href:'/kits-descoberta'})+
      banner('Confianca','Compre com <b>seguranca</b>',
        'Originalidade garantida e entrega para todo o Brasil.',
        ['<b>100% originais</b>, com procedencia','<b>Envio</b> para todo o Brasil','E ainda: <b>leve 6, pague 5</b>'],
        {txt:'Comecar agora',href:'/decants-masculinos'})+
      '</div>'+
      '<button class="arrow prev" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>'+
      '<button class="arrow next" aria-label="Proximo"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>'+
      '<div class="dots"></div></div>';

    var wrap=document.createElement('div'); wrap.id='luxdec';
    wrap.style.margin='40px auto'; wrap.innerHTML=html;
    slider.insertAdjacentElement('afterend', wrap);

    // carrossel
    var track=wrap.querySelector('.track');
    var slides=Array.prototype.slice.call(track.children);
    var dotsBox=wrap.querySelector('.dots');
    slides.forEach(function(_,i){
      var d=document.createElement('button'); d.className='dot'+(i===0?' active':'');
      d.addEventListener('click',function(){track.scrollTo({left:track.clientWidth*i,behavior:'smooth'});});
      dotsBox.appendChild(d);
    });
    var dots=Array.prototype.slice.call(dotsBox.children);
    wrap.querySelector('.next').addEventListener('click',function(){track.scrollBy({left:track.clientWidth,behavior:'smooth'});});
    wrap.querySelector('.prev').addEventListener('click',function(){track.scrollBy({left:-track.clientWidth,behavior:'smooth'});});
    track.addEventListener('scroll',function(){
      var idx=Math.round(track.scrollLeft/track.clientWidth);
      dots.forEach(function(d,i){d.classList.toggle('active',i===idx);});
    },{passive:true});
  }

  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',init); }
  else { init(); }
  // fallback: alguns temas montam a home async
  setTimeout(init, 1500);
})();
