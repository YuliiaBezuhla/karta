/* Тёмный конспект урока (новый формат, одобрен 28.11.2026). ckdPatch(code) -> новый код T123 урока.
   Данные берутся из window.CKL: book/bookCover/bookEnd (или summary). */
function ckdRender(C,V,esc){
var F=function(s){return esc(String(s==null?'':s)).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<span class="y">$1</span>').replace(/\|/g,'<br>');};
var T=function(s){return String(s||'').replace(/[*|]/g,' ').replace(/\s+/g,' ').trim();};
var P=(C.book&&C.book.length)?C.book.slice():(C.summary||[]).map(function(s){return {h:s.t,p:s.d,part:s.part};});
var cv=C.bookCover||{sc:'конспект',h:String(C.title||'').replace(/<\/?em>/g,'*')};
var E=C.bookEnd||{};
var mins=Math.max(2,Math.round(P.length*0.8));
var x='<section class="ckd rise" id="ck-dark" data-n="'+esc(String(C.n))+'"><div class="ckd-acc closed" id="ckd-acc">';
x+='<div class="ckd-h" id="ckd-tg" role="button" tabindex="0"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffd21f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg><b>Конспект урока<small>'+P.length+' '+(P.length%10==1&&P.length%100!=11?'часть':(P.length%10>=2&&P.length%10<=4&&(P.length%100<12||P.length%100>14)?'части':'частей'))+' · '+mins+' мин</small></b><i class="ckd-arr"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg></i></div>';
x+='<div class="ckd-kb"><div class="ckd-bar0"><a class="ckd-full" id="ckd-full" role="button">Открыть на весь экран ↗</a><a class="ckd-x" id="ckd-x" role="button">✕ Закрыть</a></div>';
x+='<div class="ckd-brand"><span class="lg">ЧИТ-<span>КОД</span></span><span class="sc">урок '+esc(String(C.n))+'</span></div>';
x+='<p class="ckd-eb">Конспект урока</p><h3 class="ckd-H">'+F(cv.h)+'</h3>'+(cv.sc?'<p class="ckd-sc">'+esc(cv.sc)+'</p>':'');
x+='<div class="ckd-toc">'+P.map(function(g,i){return '<a data-i="'+i+'" role="button"><i>'+(i<9?'0':'')+(i+1)+'</i><span>'+esc(T(g.sc&&T(g.h).length>48?g.sc:(g.h||g.sc)))+'</span></a>';}).join('')+'</div>';
P.forEach(function(g,i){
 var ps=[].concat(g.p||[]),L=g.list||[],K=g.cards||[];
 x+='<section class="ckd-s" id="ckd-s'+i+'"><div class="ckd-pt"><i>'+(i+1)+'</i><span>'+esc(g.sc||'часть')+'</span></div>'+(g.h?'<h4 class="ckd-H2">'+F(g.h)+'</h4>':'');
 if(ps.length==1&&!L.length&&!K.length){x+='<div class="ckd-qt">'+F(ps[0])+'</div>';}else{ps.forEach(function(p){x+='<p>'+F(p)+'</p>';});}
 if(L.length){x+='<div class="ckd-flow">'+L.map(function(q,k){return '<div class="ckd-st"><div class="c"><i>'+esc(String(q[2]||k+1))+'</i></div><div><b>'+F(q[0])+'</b>'+(q[1]?'<small>'+F(q[1])+'</small>':'')+'</div></div>';}).join('')+'</div>';}
 if(K.length){x+='<div class="ckd-cards'+(K.length==2?' two':'')+'">'+K.map(function(q,k){return '<div class="ckd-cd"><em>'+(k+1)+'</em><b>'+F(q[0])+'</b><span>'+F(q[1])+'</span></div>';}).join('')+'</div>';}
 [].concat(g.after||[]).forEach(function(p){x+='<p>'+F(p)+'</p>';});
 if(g.part!=null&&V&&V.length>1){x+='<button class="ckd-jump jump" data-go="'+g.part+'">▶ смотреть в части '+(g.part+1)+'</button>';}
 x+='</section>';
});
x+='<section class="ckd-s ckd-end"><p class="ckd-sc">'+esc(E.sc||'запомните')+'</p>'+(E.big?'<div class="ckd-big">'+esc(E.big)+'</div>':'')+'<h4 class="ckd-H2">'+F(E.h||'Главное - *применить*')+'</h4>'+(E.p?'<p>'+F(E.p)+'</p>':'');
x+='<p class="ckd-eb" style="margin-top:22px">Отметьте, что разобрали</p><div class="ckd-chk">'+P.map(function(g,i){return '<label><input type="checkbox" data-i="'+i+'"><span>'+esc(T(g.h||g.sc))+'</span></label>';}).join('')+'</div>';
x+='<div class="ckd-pbar"><i></i></div><p class="ckd-res">Разобрано <b>0</b> из '+P.length+'</p>';
x+='<button class="ckd-btn" id="ckd-hw">К заданию →</button><p class="ckd-copy">© Юлия Безуглая, ROSINKA.FM</p></section>';
x+='<button class="ckd-mini" id="ckd-mini">Свернуть конспект <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg></button></div></div></section>';
return x;
}
function ckdBind(){
var s=document.getElementById('ck-dark');if(!s)return;
var acc=document.getElementById('ckd-acc'),n=s.getAttribute('data-n'),K='ck4-kd'+n;
var open=function(){acc.classList.remove('closed');fit();};
var close=function(){acc.classList.add('closed');acc.classList.remove('fs');document.documentElement.style.overflow='';s.scrollIntoView({behavior:'smooth',block:'start'});};
document.getElementById('ckd-tg').addEventListener('click',function(){if(acc.classList.contains('closed')){open();}else{close();}});
document.getElementById('ckd-mini').addEventListener('click',close);
document.getElementById('ckd-x').addEventListener('click',function(){acc.classList.remove('fs');document.documentElement.style.overflow='';s.scrollIntoView({block:'start'});});
document.getElementById('ckd-full').addEventListener('click',function(){open();acc.classList.add('fs');document.documentElement.style.overflow='hidden';acc.scrollTop=0;});
[].forEach.call(s.querySelectorAll('.ckd-toc a'),function(a){a.addEventListener('click',function(){var t=document.getElementById('ckd-s'+a.getAttribute('data-i'));if(!t)return;if(acc.classList.contains('fs')){acc.scrollTo({top:t.offsetTop-10,behavior:'smooth'});}else{t.scrollIntoView({behavior:'smooth',block:'start'});}});});
var cb=s.querySelectorAll('.ckd-chk input'),st={};try{st=JSON.parse(localStorage.getItem(K)||'{}');}catch(e){}
var upd=function(){var c=0;[].forEach.call(cb,function(b){if(b.checked)c++;});s.querySelector('.ckd-pbar i').style.width=(cb.length?c/cb.length*100:0)+'%';s.querySelector('.ckd-res b').textContent=c;};
[].forEach.call(cb,function(b){b.checked=!!st[b.getAttribute('data-i')];b.addEventListener('change',function(){st[b.getAttribute('data-i')]=b.checked?1:0;try{localStorage.setItem(K,JSON.stringify(st));}catch(e){}upd();});});upd();
document.getElementById('ckd-hw').addEventListener('click',function(){acc.classList.remove('fs');document.documentElement.style.overflow='';var hw=document.querySelector('#ckl .hw');if(hw)hw.scrollIntoView({behavior:'smooth',block:'start'});});
var fit=function(){[].forEach.call(s.querySelectorAll('.ckd-H,.ckd-H2,.ckd-big'),function(h){h.style.fontSize='';var fs=parseFloat(getComputedStyle(h).fontSize),k=0;while(h.scrollWidth>h.clientWidth+1&&k<40){fs*=0.94;h.style.fontSize=fs+'px';k++;}});};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);window.addEventListener('resize',fit);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target);}});},{threshold:0.12,root:null});[].forEach.call(s.querySelectorAll('.ckd-s,.ckd-toc,.ckd-flow,.ckd-cards'),function(el){el.classList.add('rv');io.observe(el);});}
}
var CKD_CSS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&display=swap"><style id="ckd-css">'
+'#ckl .ckd{margin:0 0 22px;--y:#ffd21f;--r:#e01414;--mt:#b9b4ae;--ln:rgba(255,255,255,.12)}'
+'#ckl .ckd *{box-sizing:border-box;min-width:0}'
+'#ckl .ckd-acc{background:#121212;border:1px solid var(--ln);border-radius:22px;overflow:hidden;position:relative}'
+'#ckl .ckd-acc.closed{border-color:rgba(255,210,31,.45);box-shadow:0 0 0 0 rgba(255,210,31,.0);animation:ckdp 2.6s ease-in-out 3}'
+'@keyframes ckdp{50%{box-shadow:0 0 0 6px rgba(255,210,31,.12)}}'
+'#ckl .ckd-h{display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer;user-select:none}'
+'#ckl .ckd-h svg{flex:none}'
+'#ckl .ckd-h b{font:800 17px/1.2 var(--display);color:#fff}'
+'#ckl .ckd-h b small{display:block;font:600 12.5px/1.3 var(--display);color:var(--mt);margin-top:3px}'
+'#ckl .ckd-arr{margin-left:auto;flex:none;width:32px;height:32px;border-radius:50%;background:#fff;display:grid;place-items:center;transition:transform .3s}'
+'#ckl .ckd-acc.closed .ckd-arr{transform:rotate(180deg);background:var(--y)}'
+'#ckl .ckd-acc.closed .ckd-kb,#ckl .ckd-acc.closed .ckd-mini{display:none}'
+'#ckl .ckd-bar0{display:flex;justify-content:flex-end;padding:0 18px 10px}'
+'#ckl .ckd-full,#ckl .ckd-x{color:var(--y);font:700 13px/1 var(--display);cursor:pointer;text-decoration:none}'
+'#ckl .ckd-x{display:none}#ckl .ckd-acc.fs .ckd-x{display:inline}#ckl .ckd-acc.fs .ckd-full{display:none}'
+'#ckl .ckd-acc.fs{position:fixed;inset:0;z-index:2147483000;border-radius:0;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#0b0b0b}'
+'#ckl .ckd-acc.fs .ckd-kb{max-width:620px;margin:0 auto}'
+'#ckl .ckd-kb{padding:6px 20px 26px;border-top:1px solid var(--ln);color:#e9e6e2;font:500 16px/1.55 var(--display)}'
+'#ckl .ckd-brand{display:flex;align-items:center;gap:10px;margin:18px 0 22px}'
+'#ckl .ckd-brand .lg{font:900 15px/1 var(--display);letter-spacing:.02em;color:#fff}#ckl .ckd-brand .lg span{color:var(--r)}'
+'#ckl .ckd-brand .sc{font:400 26px/1 "Gogol",var(--script);color:var(--y)}'
+'#ckl .ckd-kb .ckd-eb{font:700 12px/1.2 var(--display);letter-spacing:.2em;text-transform:uppercase;color:var(--mt);margin:0 0 12px}'
+'#ckl .ckd-H{font:700 clamp(32px,9.5vw,44px)/1.04 Oswald,var(--display);text-transform:uppercase;margin:0 0 14px;color:#fff;overflow-wrap:normal;word-break:normal}'
+'#ckl .ckd-H2{font:700 clamp(26px,8vw,36px)/1.06 Oswald,var(--display);text-transform:uppercase;margin:0 0 16px;color:#fff;overflow-wrap:normal;word-break:normal}'
+'#ckl .ckd .y{color:var(--y)}'
+'#ckl .ckd-kb .ckd-sc{font:400 30px/1.05 "Gogol",var(--script);color:var(--y);margin:0 0 10px}'
+'#ckl .ckd-kb p{margin:0 0 14px;color:#e9e6e2;font:500 16px/1.55 var(--display)}#ckl .ckd-kb p b{color:#fff}'
+'#ckl .ckd-toc{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:22px 0 8px}'
+'#ckl .ckd-toc a{display:block;background:#0c0c0c;border:1px solid var(--ln);border-radius:16px;padding:12px 14px 14px;color:#fff;text-decoration:none;cursor:pointer;transition:border-color .2s,transform .2s}'
+'#ckl .ckd-toc a:hover{border-color:var(--y);transform:translateY(-2px)}'
+'#ckl .ckd-toc a i{display:block;font:700 24px/1 Oswald,var(--display);color:var(--y);font-style:normal;margin-bottom:6px}'
+'#ckl .ckd-toc a span{display:block;font:600 13.5px/1.3 var(--display)}'
+'#ckl .ckd-s{padding:30px 0 10px;border-top:1px solid var(--ln);margin-top:22px}'
+'#ckl .ckd-pt{display:flex;align-items:center;gap:14px;margin-bottom:16px}'
+'#ckl .ckd-pt i{flex:none;width:54px;height:54px;border-radius:50%;border:2.5px solid var(--y);display:grid;place-items:center;font:700 25px/1 Oswald,var(--display);font-style:normal;color:var(--y)}'
+'#ckl .ckd-pt span{font:400 28px/1.05 "Gogol",var(--script);color:var(--mt)}'
+'#ckl .ckd-qt{border-left:4px solid var(--y);padding:4px 0 4px 18px;margin:18px 0;font:600 19px/1.4 var(--display);color:#fff}#ckl .ckd-qt b{color:var(--y)}'
+'#ckl .ckd-flow{margin:18px 0 6px}'
+'#ckl .ckd-st{display:grid;grid-template-columns:44px 1fr;gap:14px}'
+'#ckl .ckd-st .c{display:flex;flex-direction:column;align-items:center}'
+'#ckl .ckd-st .c i{width:44px;height:44px;border-radius:12px;border:2px solid #fff;display:grid;place-items:center;font:700 19px/1 Oswald,var(--display);font-style:normal;color:#fff;background:#121212}'
+'#ckl .ckd-st .c::after{content:"";flex:1;width:2px;background:var(--y);margin:4px 0;min-height:14px}'
+'#ckl .ckd-st:last-child .c::after{display:none}'
+'#ckl .ckd-st:last-child .c i{background:var(--y);border-color:var(--y);color:#111}'
+'#ckl .ckd-st>div:last-child{padding-bottom:16px}'
+'#ckl .ckd-st b{display:block;font:700 16px/1.3 var(--display);margin:11px 0 4px;color:#fff}'
+'#ckl .ckd-st small{display:block;color:var(--mt);font:500 14px/1.45 var(--display)}'
+'#ckl .ckd-cards{display:grid;gap:10px;margin:16px 0 10px}#ckl .ckd-cards.two{grid-template-columns:1fr 1fr}'
+'#ckl .ckd-cd{position:relative;background:#0c0c0c;border:1px solid var(--ln);border-radius:16px;padding:14px 14px 15px}'
+'#ckl .ckd-cd:nth-child(odd){border-color:rgba(255,210,31,.35)}#ckl .ckd-cd:nth-child(even){border-color:rgba(224,20,20,.4)}'
+'#ckl .ckd-cd em{position:absolute;top:10px;right:12px;font:700 13px/1 Oswald,var(--display);font-style:normal;color:#5c5650}'
+'#ckl .ckd-cd b{display:block;font:800 12.5px/1.25 var(--display);letter-spacing:.08em;text-transform:uppercase;color:var(--y);margin:0 22px 6px 0}'
+'#ckl .ckd-cd:nth-child(even) b{color:#ff5a5a}'
+'#ckl .ckd-cd span{display:block;font:500 14.5px/1.45 var(--display);color:#e1ddd8}'
+'#ckl .ckd-jump{background:none;border:0;padding:6px 0;margin:4px 0 0;color:var(--y);font:800 12px/1 var(--display);letter-spacing:.06em;text-transform:uppercase;cursor:pointer}'
+'#ckl .ckd-big{font:700 128px/.85 Oswald,var(--display);color:var(--y);margin:6px 0 8px}'
+'#ckl .ckd-chk{display:grid;gap:8px;margin:8px 0 14px}'
+'#ckl .ckd-chk label{display:flex;gap:12px;align-items:center;background:#0c0c0c;border:1px solid var(--ln);border-radius:14px;padding:12px 14px;cursor:pointer;font:600 14.5px/1.35 var(--display);color:#fff}'
+'#ckl .ckd-chk input{appearance:none;-webkit-appearance:none;flex:none;width:24px;height:24px;border-radius:7px;border:2px solid #666;display:grid;place-items:center;margin:0;cursor:pointer;background:transparent}'
+'#ckl .ckd-chk input:checked{background:var(--y);border-color:var(--y)}'
+'#ckl .ckd-chk input:checked::after{content:"✓";color:#111;font:900 15px/1 var(--display)}'
+'#ckl .ckd-chk label:has(input:checked){border-color:rgba(255,210,31,.5)}'
+'#ckl .ckd-pbar{height:10px;background:#222;border-radius:9px;overflow:hidden;margin:4px 0 8px}'
+'#ckl .ckd-pbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--y),var(--r));transition:width .5s}'
+'#ckl .ckd-res{font:600 14px/1.4 var(--display)!important;color:var(--mt)!important}#ckl .ckd-res b{color:var(--y)!important}'
+'#ckl .ckd-btn{display:block;width:100%;margin:16px 0 0;border:0;border-radius:99px;padding:16px;font:800 14px/1 var(--display);letter-spacing:.04em;text-transform:uppercase;background:linear-gradient(90deg,#ff2b2b,#b00000);color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(224,20,20,.35)}'
+'#ckl .ckd-copy{font:500 12px/1.3 var(--display)!important;color:#77716b!important;margin-top:20px!important}'
+'#ckl .ckd-mini{position:sticky;bottom:14px;display:flex;align-items:center;gap:8px;margin:0 auto 14px;width:max-content;max-width:90%;background:var(--y);color:#111;border:0;border-radius:99px;padding:10px 16px;font:800 13px/1 var(--display);cursor:pointer;z-index:5;box-shadow:0 6px 18px rgba(0,0,0,.55)}'
+'#ckl .ckd .rv{opacity:0;transform:translateY(22px)}'
+'#ckl .ckd .rv.go{opacity:1;transform:none;transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}'
+'#ckl .ckd-flow.go .ckd-st{animation:ckdu .55s both}#ckl .ckd-flow.go .ckd-st:nth-child(2){animation-delay:.12s}#ckl .ckd-flow.go .ckd-st:nth-child(3){animation-delay:.24s}#ckl .ckd-flow.go .ckd-st:nth-child(4){animation-delay:.36s}#ckl .ckd-flow.go .ckd-st:nth-child(5){animation-delay:.48s}#ckl .ckd-flow.go .ckd-st:nth-child(n+6){animation-delay:.6s}'
+'#ckl .ckd-cards.go .ckd-cd{animation:ckdu .55s both}#ckl .ckd-cards.go .ckd-cd:nth-child(2){animation-delay:.12s}#ckl .ckd-cards.go .ckd-cd:nth-child(3){animation-delay:.24s}#ckl .ckd-cards.go .ckd-cd:nth-child(n+4){animation-delay:.36s}'
+'@keyframes ckdu{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'
+'@media (max-width:370px){#ckl .ckd-cards.two{grid-template-columns:1fr}}'
+'@media (prefers-reduced-motion:reduce){#ckl .ckd *{animation:none!important;transition:none!important}#ckl .ckd .rv{opacity:1;transform:none}}'
+'</style>';
var CKD_JS='if((C.book&&C.book.length)||(C.summary&&C.summary.length)){\nh+=('+ckdRender.toString()+')(C,V,esc);\n}\n';
var CKD_BIND='\n/* ckdark */('+ckdBind.toString().replace(/\n/g,' ')+')();/* /ckdark */\n';
function ckdPatch(code){
  var reNew=/if\(\(C\.book&&C\.book\.length\)\|\|\(C\.summary&&C\.summary\.length\)\)\{\n[\s\S]*?\n\}\n(?=if\(C\.)/;
  var reOld=/if\(C\.summary&&C\.summary\.length\)\{\n[\s\S]*?\n\}\n(?=if\(C\.)/;
  if(reNew.test(code)) code=code.replace(reNew,function(){return CKD_JS;});
  else if(reOld.test(code)) code=code.replace(reOld,function(){return CKD_JS;});
  else throw new Error('no book block');
  code=code.replace(/<style id="ckb-css">[\s\S]*?<\/style>/,'');
  code=code.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Oswald[^>]*><style id="ckd-css">[\s\S]*?<\/style>/,'');
  var si=code.indexOf('</style>'); if(si<0) throw new Error('no style');
  code=code.slice(0,si+8)+CKD_CSS+code.slice(si+8);
  if(code.indexOf('/* ckdark */')>=0){ code=code.replace(/\n\/\* ckdark \*\/[\s\S]*?\/\* \/ckdark \*\/\n/,function(){return CKD_BIND;}); }
  else if(code.indexOf('/* ckbook */')>=0){ code=code.replace(/\n\/\* ckbook \*\/[^\n]*\n/,function(){return CKD_BIND;}); }
  else { var bk="var kd=$('ck-konsp');"; var bi=code.indexOf(bk); if(bi<0) throw new Error('no kd'); code=code.slice(0,bi)+CKD_BIND+code.slice(bi); }
  return code;
}
if(typeof module!=='undefined') module.exports={ckdPatch:ckdPatch,ckdRender:ckdRender};
