/* Página de projeto: header é pílula desde o topo; cor do texto da pílula segue o fundo; mídias ausentes mostram o nome do arquivo. */
(function(){
var hd=document.querySelector(".hd"),hero=document.querySelector(".hero"),ft=document.querySelector(".ft");
if(/[?&]grid/.test(location.search))document.body.classList.add("gridver");

/* mídias: placeholder com o nome do arquivo quando o arquivo ainda não existe */
document.querySelectorAll("[data-nome]").forEach(function(f){
  var m=f.querySelector("video,img");if(!m)return;
  var falha=function(){f.classList.add("vazio")};
  if(m.tagName==="IMG"){m.addEventListener("error",falha);if(m.complete&&!m.naturalWidth)falha()}
  else{m.addEventListener("error",falha,true);if(m.error)falha()}
});
/* vídeos: tocam uma vez quando aparecem (metade da mídia, ou mídia ocupando metade da tela); fora da tela pausam e depois continuam.
   No fim param no último quadro e mostram o play para ver de novo; o play também aparece se o aparelho bloquear o início automático. */
[].forEach.call(document.querySelectorAll("video"),function(v){
  var cx=v.closest(".md,.hero")||v.parentNode,bt=null,fim=false;
  function mostra(){
    if(!bt){
      bt=document.createElement("button");bt.type="button";bt.className="ver";
      bt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5v17L21 12z"/></svg>';
      bt.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if(fim){fim=false;v.currentTime=0}toca()});
      cx.appendChild(bt);bt.offsetWidth;
    }
    bt.setAttribute("aria-label",fim?"Ver o vídeo de novo":"Ver o vídeo");bt.classList.add("on");
  }
  function toca(){var p=v.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==="NotAllowedError")mostra()})}
  v.addEventListener("playing",function(){if(bt)bt.classList.remove("on")});
  v.addEventListener("ended",function(){fim=true;mostra()});
  if(!("IntersectionObserver" in window)){mostra();return}
  new IntersectionObserver(function(es){
    var e=es[es.length-1],r=e.intersectionRatio,meia=r>=.5||e.intersectionRect.height>=innerHeight*.5;
    if(r<.15){if(!v.paused)v.pause()}
    else if(meia&&!fim&&v.paused&&!v.closest(".sl:not(.on)"))toca();
  },{threshold:[0,.15,.25,.35,.5,.65]}).observe(v);
});

/* carrossel: setas, linha na base e arraste com o dedo; em volta contínua (depois da última vem a primeira) */
[].forEach.call(document.querySelectorAll(".carr"),function(c){
  var sl=[].slice.call(c.querySelectorAll(".sl")),n=sl.length,i=0,tm=0,bt=c.querySelectorAll(".ant,.prox"),pts=c.querySelector(".pts"),pt=[].slice.call(pts.querySelectorAll("button")),bar=pts.querySelector(".bar"),tl=c.querySelector(".tela"),
      calmo=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)"),T="transform .65s cubic-bezier(.23,1,.32,1)";
  function viz(d){return sl[(i+d+n)%n]}
  function por(s,x,t){s.style.transition=t?T:"none";s.style.transform=x?"translate3d("+x+"px,0,0)":""}
  function video(s,toca){var v=s.querySelector("video");if(!v)return;if(toca){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()}
  function fim(){clearTimeout(tm);tm=0;sl.forEach(function(s,k){por(s,0);s.classList.toggle("on",k===i);if(k!==i)video(s)})}
  function barra(p,t){bar.style.transition=t?"":"none";bar.style.transform="translateX("+(Math.max(0,Math.min(n-1,p))*100).toFixed(2)+"%)"}
  function marca(){barra(i,true);
    sl.forEach(function(s,k){if(k===i)s.removeAttribute("aria-hidden");else s.setAttribute("aria-hidden","true")});
    pt.forEach(function(b,k){if(k===i)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")});c.classList.toggle("claro",sl[i].getAttribute("data-tom")==="claro")}
  function vai(d,dx,alvo){
    if(tm)fim();
    var k=alvo===undefined?(i+d+n)%n:alvo;if(k===i)return;
    var W=c.clientWidth,de=sl[i],pa=sl[k];i=k;marca();
    sl.forEach(function(s,k){s.classList.toggle("on",s===de||s===pa)});
    video(pa,true);
    if(calmo&&calmo.matches){fim();return}
    por(de,dx||0);por(pa,d*W+(dx||0));pa.offsetWidth;por(de,-d*W,true);por(pa,0,true);tm=setTimeout(fim,700);
  }
  [].forEach.call(bt,function(b){b.addEventListener("click",function(){vai(b.classList.contains("ant")?-1:1)})});
  pt.forEach(function(b,k){b.addEventListener("click",function(){if(!arr)vai(k>i?1:-1,0,k)})});
  /* slider: arrastar a barra (dedo ou mouse) leva as imagens junto e para na mais próxima */
  var sx=null,so=0,sp=0,arr=false;
  function em(x){var r=pts.getBoundingClientRect();return (x-r.left)/r.width*n-.5}
  pts.addEventListener("pointerdown",function(e){if(!e.isPrimary||e.button>0)return;if(tm)fim();arr=false;sx=e.clientX;so=em(sx)-i;if(Math.abs(so)>.5)so=0});
  pts.addEventListener("pointermove",function(e){
    if(sx===null||!e.isPrimary)return;
    if(!arr){if(Math.abs(e.clientX-sx)<4)return;arr=true;try{pts.setPointerCapture(e.pointerId)}catch(_){}}
    sp=Math.max(0,Math.min(n-1,em(e.clientX)-so));var a=Math.min(n-2,Math.floor(sp)),W=c.clientWidth;
    sl.forEach(function(s,k){s.classList.toggle("on",k===a||k===a+1)});por(sl[a],(a-sp)*W);por(sl[a+1],(a+1-sp)*W);barra(sp);
  });
  function larga(e){
    if(sx===null||!e.isPrimary)return;sx=null;if(!arr)return;
    var a=Math.min(n-2,Math.floor(sp)),W=c.clientWidth;i=Math.round(sp);marca();video(sl[i],true);
    por(sl[a],(a-i)*W,true);por(sl[a+1],(a+1-i)*W,true);tm=setTimeout(fim,calmo&&calmo.matches?0:700);setTimeout(function(){arr=false},0);
  }
  pts.addEventListener("pointerup",larga);pts.addEventListener("pointercancel",larga);
  marca();
  /* arraste (só toque): na horizontal move o carrossel, na vertical a página rola normalmente */
  var x0=null,t0=0,dx=0,id=null;
  tl.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"||!e.isPrimary)return;if(tm)fim();x0=e.clientX;t0=e.timeStamp;dx=0;id=null});
  tl.addEventListener("pointermove",function(e){
    if(x0===null||!e.isPrimary)return;dx=e.clientX-x0;
    if(id===null){if(Math.abs(dx)<6)return;id=e.pointerId;try{tl.setPointerCapture(id)}catch(_){}}
    var W=c.clientWidth,d=dx<0?1:-1,p=viz(d);
    sl.forEach(function(s,k){s.classList.toggle("on",k===i||s===p)});por(sl[i],dx);por(p,d*W+dx);barra(i-dx/W);
  });
  function solta(e){
    if(x0===null||!e.isPrimary)return;var arr=id!==null,W=c.clientWidth;x0=null;if(!arr)return;
    var d=dx<0?1:-1,v=Math.abs(dx)/Math.max(1,e.timeStamp-t0);
    if(e.type==="pointerup"&&(Math.abs(dx)>W*.2||(v>.35&&Math.abs(dx)>20))){vai(d,dx);return}
    por(sl[i],0,true);por(viz(d),d*W,true);barra(i,true);tm=setTimeout(fim,700);
  }
  tl.addEventListener("pointerup",solta);tl.addEventListener("pointercancel",solta);
});

/* header ↔ pílula */
var pil=false;
function fundo(){ /* pílula sobre o hero ou o rodapé: texto branco; sobre a página clara: texto escuro */
  var y=38,fb=ft.getBoundingClientRect(),hb=hero?hero.getBoundingClientRect():null;
  var escuro=(hb&&hb.top<y&&hb.bottom>y)||(fb.top<y);
  hd.classList.toggle("claro",pil&&!escuro);
}
/* todas as larguras: header preto de 76 px no topo; vira pílula depois de rolar a altura do header */
var cel=matchMedia("(max-width:760px)");
/* marca e links: no topo nas margens do grid; na pílula, dentro dela (deslizam só com transform: --dx = recuo da pílula - margem) */
var sonda=document.createElement("div");sonda.setAttribute("aria-hidden","true");sonda.style.cssText="position:absolute;left:0;top:0;height:0;width:var(--m);visibility:hidden;pointer-events:none";document.body.appendChild(sonda);
function medeDx(){var pad=parseFloat(getComputedStyle(hd).paddingLeft)||0,m=sonda.getBoundingClientRect().width;hd.style.setProperty("--dx",Math.max(0,pad-m).toFixed(2)+"px")}
medeDx();addEventListener("resize",medeDx);
/* texto do projeto em 2 colunas: quando a virada de coluna cai entre dois parágrafos, o navegador reserva o espaço entre eles na altura do bloco (+10).
   Aqui a altura do bloco vira a da coluna mais alta, para o espaço até a próxima imagem ficar igual ao .ai. */
function colunas(){document.querySelectorAll("main>.txt").forEach(function(t){
  t.style.height="";t.style.columnFill="";var r=t.getBoundingClientRect(),b=0;
  t.querySelectorAll("p").forEach(function(p){[].forEach.call(p.getClientRects(),function(q){b=Math.max(b,q.bottom-r.top)})});
  if(getComputedStyle(t).columnCount!=="auto"&&b>0&&r.height-b>.5&&r.height-b<=20){t.style.columnFill="auto";t.style.height=Math.ceil(b)+"px"}
})}
colunas();addEventListener("resize",colunas);addEventListener("load",colunas);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(colunas);
/* legendas das capas numa linha só: quando não cabe, corta na última palavra inteira (sem "…", como no .ai); o texto completo fica no title */
function legendas(){document.querySelectorAll(".cap .desc").forEach(function(d){
  var t=d.getAttribute("data-txt");if(t===null){t=d.textContent;d.setAttribute("data-txt",t);d.title=t}
  d.textContent=t;var w=t.split(" "),r=document.createRange(),lg=function(){r.selectNodeContents(d);return r.getBoundingClientRect().width},cx=d.clientWidth-2;
  /* tolera até 1 px a mais (a medida do navegador sai frações maior que a do Illustrator) */
  while(w.length>1&&lg()>cx+1){w.pop();d.textContent=w.join(" ").replace(/(\s*,|\s+(e|de|da|do|das|dos|com|para))+$/i,"")}
})}
legendas();addEventListener("resize",legendas);addEventListener("load",legendas);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(legendas);
/* celular: menu (ícone de 3 traços) abre os links num cartão abaixo do header */
var mb=hd.querySelector(".menu");
if(mb){
  var abre=function(ab){hd.classList.toggle("aberto",ab);mb.setAttribute("aria-expanded",ab?"true":"false");mb.setAttribute("aria-label",ab?"Fechar menu":"Abrir menu")};
  mb.addEventListener("click",function(e){e.stopPropagation();abre(!hd.classList.contains("aberto"))});
  hd.querySelectorAll("nav a").forEach(function(a){a.addEventListener("click",function(){abre(false)})});
  document.addEventListener("click",function(e){if(!hd.contains(e.target))abre(false)});
  addEventListener("keydown",function(e){if(e.key==="Escape"&&hd.classList.contains("aberto")){abre(false);mb.focus()}});
  var fechaSeLargo=function(){if(!cel.matches)abre(false)};if(cel.addEventListener)cel.addEventListener("change",fechaSeLargo);else if(cel.addListener)cel.addListener(fechaSeLargo);
}
function estado(){var p=scrollY>76;if(p!==pil){pil=p;hd.classList.toggle("pilula",p)}}
hd.style.transition="none";hd.classList.add("sem");pil=hd.classList.contains("pilula");estado();void getComputedStyle(hd,"::after").opacity;
setTimeout(function(){hd.style.transition="";hd.classList.remove("sem")},60);
function rolar(){estado();fundo()}
addEventListener("scroll",rolar,{passive:true});addEventListener("resize",rolar);

rolar();
/* formulário do rodapé: envia pelo Web3Forms para o e-mail cadastrado na chave (sem servidor próprio).
   Sem chave, ou se o serviço falhar/demorar, abre o e-mail da pessoa com a mensagem pronta para DESTINO. */
var DESTINO="ritterdesigner@gmail.com", CHAVE_WEB3FORMS="d4085b23-c21e-415b-8d48-0167d169ff85";
function porEmail(d){location.href="mailto:"+DESTINO+"?subject="+encodeURIComponent("Contato pelo site rttr — "+d.get("nome"))+"&body="+encodeURIComponent(d.get("assunto")+"\n\n"+d.get("nome")+"\nWhatsApp: "+d.get("whatsapp")+"\nE-mail: "+d.get("email"))}
document.querySelectorAll(".fc").forEach(function(fm){
  var st=fm.querySelector(".status"),bt=fm.querySelector("button");
  /* WhatsApp: seletor de país (bandeira + DDI) e máscara conforme a numeração de cada país (js/paises.js) */
  var tel=fm.querySelector("#fc-whats"),sel=fm.querySelector("#fc-pais"),pv=fm.querySelector(".pv"),PS=window.RTTR_PAISES||[],pais=PS[0];
  function aplica(mask,n){var o="",k=0;for(var i=0;i<mask.length&&k<n.length;i++){var c=mask[i];if(c==="0")o+=n[k++];else o+=c}return o}
  function formata(){
    if(!tel||!pais)return;var n=tel.value.replace(/\D/g,"");
    if(!pais.mask){n=n.slice(0,15);tel.value=n?"+"+n:"";tel.setCustomValidity(!n||n.length>=8?"":"Informe DDI + número");return}
    var ms=pais.mask.split("|"),cap=ms.map(function(m){return(m.match(/0/g)||[]).length});
    if(n.indexOf(pais.ddi)===0&&n.length>Math.max.apply(null,cap))n=n.slice(pais.ddi.length);
    n=n.slice(0,Math.max.apply(null,cap));
    var m=ms[0];for(var i=0;i<ms.length;i++){m=ms[i];if(n.length<=cap[i])break}
    tel.value=aplica(m,n).replace(/[^0-9]+$/,"");
    tel.setCustomValidity(!n||cap.indexOf(n.length)>=0?"":"Número incompleto");
  }
  function escolhe(id){
    for(var i=0;i<PS.length;i++)if(PS[i].id===id)pais=PS[i];
    pv.querySelector(".bandeira").innerHTML=pais.svg;pv.querySelector(".cod").textContent=pais.ddi?"+"+pais.ddi:"+";
    var ex=pais.ex||pais.mask.split("|").pop();tel.placeholder=ex;formata();
  }
  if(tel&&sel&&PS.length){
    sel.innerHTML=PS.map(function(p){return'<option value="'+p.id+'">'+p.nome+(p.ddi?" +"+p.ddi:"")+"</option>"}).join("");
    sel.addEventListener("change",function(){escolhe(sel.value);tel.focus()});
    tel.addEventListener("input",formata);escolhe("BR");
    fm.querySelector(".tel").addEventListener("click",function(e){if(e.target!==sel)tel.focus()});
  }
  fm.addEventListener("reset",function(){setTimeout(function(){if(sel){sel.value="BR";escolhe("BR")}},0)});
  fm.numeroWhats=function(v){return pais&&pais.ddi?"+"+pais.ddi+" "+v:v};
  fm.addEventListener("submit",function(e){
    e.preventDefault();
    if(!fm.checkValidity()){var inv=fm.querySelector(":invalid");st.className="status erro";st.textContent="Preencha todos os campos obrigatórios"+(inv&&inv.type==="email"?" com um e-mail válido.":inv&&inv.id==="fc-whats"?" com o número de WhatsApp completo.":".");if(inv)inv.focus();return}
    var d=new FormData(fm);if(d.get("_honey"))return;d.set("whatsapp",fm.numeroWhats(d.get("whatsapp")));
    if(!CHAVE_WEB3FORMS){porEmail(d);st.className="status";st.textContent="Abrimos o seu e-mail com a mensagem pronta. É só enviar.";return}
    var dados={access_key:CHAVE_WEB3FORMS,subject:"Contato pelo site rttr — "+d.get("nome"),from_name:"Site rttr",replyto:d.get("email"),
      name:d.get("nome"),email:d.get("email"),WhatsApp:d.get("whatsapp"),message:d.get("assunto"),"Página":location.pathname};
    bt.disabled=true;st.className="status";st.textContent="Enviando…";
    var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},12000);
    fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(dados),signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw new Error(j.message||r.status)})})
      .then(function(){fm.reset();st.className="status ok";st.textContent="Mensagem enviada. Obrigado! Respondemos em breve."})
      .catch(function(){porEmail(d);st.className="status erro";st.innerHTML='Não conseguimos enviar pelo site; abrimos o seu e-mail com a mensagem pronta. Se não abriu, escreva para <a href="mailto:'+DESTINO+'">'+DESTINO+'</a>.'})
      .then(function(){clearTimeout(tm);bt.disabled=false});
  });
});

/* movimento: entrada dos blocos + parallax leve (desligado no celular e com movimento reduzido) */
(function(){
  var mm=window.matchMedia;if(!mm||mm("(prefers-reduced-motion: reduce)").matches)return;
  if("IntersectionObserver" in window){
    var alvos=[].slice.call(document.querySelectorAll(".ficha,.txt,.md,.card,.setas")).filter(function(el){return !el.closest(".card .md")&&!(el.classList.contains("md")&&el.closest(".card"))});
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ob.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
    alvos.forEach(function(el){el.classList.add("rv");ob.observe(el)});
  }
  var heroM=hero&&hero.querySelector("video,img"),mds=[].slice.call(document.querySelectorAll(".md")).filter(function(m){return !m.closest(".card")&&!m.classList.contains("carr")});
  var liga=mm("(min-width:761px) and (hover:hover)"),pend=false;
  function px(){
    pend=false;var ok=liga.matches,vh=innerHeight;
    if(heroM){var t=hero.getBoundingClientRect().top;heroM.style.transform=ok&&t<0?"translate3d(0,"+(-t*.12).toFixed(1)+"px,0)":""}
    mds.forEach(function(m){
      m.classList.toggle("px",ok);var mi=m.querySelector("video,img");if(!mi)return;
      if(!ok){mi.style.transform="";return}
      var r=m.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;
      var p=(r.top+r.height/2-vh/2)/(vh/2+r.height/2);p=Math.max(-1,Math.min(1,p));
      mi.style.transform="translate3d(0,"+(-p*20).toFixed(1)+"px,0)";
    });
  }
  function pede(){if(!pend){pend=true;requestAnimationFrame(px)}}
  addEventListener("scroll",pede,{passive:true});addEventListener("resize",pede);px();
})();
})();
