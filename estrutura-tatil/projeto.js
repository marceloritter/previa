/* Página de projeto: header vira pílula ao rolar; cor do texto da pílula segue o fundo; mídias ausentes mostram o nome do arquivo. */
(function(){
var hd=document.querySelector(".hd"),hero=document.querySelector(".hero"),ft=document.querySelector(".ft");
if(/[?&]grid/.test(location.search))document.body.classList.add("gridver");

/* mídias: placeholder com o nome do arquivo quando o arquivo ainda não existe */
document.querySelectorAll("[data-nome]").forEach(function(f){
  var m=f.querySelector("video,img");if(!m)return;
  var falha=function(){f.classList.add("vazio")};
  if(m.tagName==="IMG"){m.addEventListener("error",falha);if(m.complete&&!m.naturalWidth)falha()}
  else{m.addEventListener("error",falha,true);if(m.error||m.networkState===3)falha()}
});
/* vídeos só tocam quando aparecem na tela */
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.15});
  document.querySelectorAll("video").forEach(function(v){io.observe(v)});
}

/* header ↔ pílula */
var pil=false;
function fundo(){ /* pílula sobre o hero ou o rodapé: texto branco; sobre a página clara: texto escuro */
  var y=38,hb=hero.getBoundingClientRect(),fb=ft.getBoundingClientRect();
  var escuro=(hb.top<y&&hb.bottom>y)||(fb.top<y);
  hd.classList.toggle("claro",pil&&!escuro);
}
function rolar(){
  var p=window.scrollY>4;
  if(p!==pil){pil=p;hd.classList.toggle("pilula",p);if(!p)vidro(false)}
  fundo();
}
addEventListener("scroll",rolar,{passive:true});addEventListener("resize",rolar);rolar();
hd.addEventListener("transitionend",function(e){if(e.propertyName==="width"&&pil)vidro(true)});

/* Liquid Glass (refração + aberração cromática) no Chromium; Safari/Firefox ficam com o desfoque CSS */
var ua=navigator.userAgent,ok=/Chrome\/|Chromium\/|OPR\//.test(ua)&&!/Firefox/.test(ua),NS="http://www.w3.org/2000/svg",defs=null;
function mapa(w,h,r,bz){
  var s='<svg xmlns="'+NS+'" width="'+w+'" height="'+h+'"><defs><linearGradient id="r" x1="100%" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="100%"><stop offset="0" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs>'+
  '<rect width="'+w+'" height="'+h+'" fill="black"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#r)"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#b)" style="mix-blend-mode:difference"/>'+
  '<rect x="'+bz+'" y="'+bz+'" width="'+(w-2*bz)+'" height="'+(h-2*bz)+'" rx="'+Math.max(r-bz,2)+'" fill="hsl(0 0% 50% / .93)" style="filter:blur('+Math.round(bz*.7)+'px)"/></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
}
function vidro(on){
  if(!ok)return;
  if(!on){hd.style.backdropFilter="";hd.style.webkitBackdropFilter="";return}
  if(!defs){var host=document.createElementNS(NS,"svg");host.setAttribute("width","0");host.setAttribute("height","0");host.style.cssText="position:absolute;pointer-events:none";host.innerHTML="<defs></defs>";document.body.appendChild(host);defs=host.firstChild}
  var w=Math.round(hd.offsetWidth),h=Math.round(hd.offsetHeight),old=document.getElementById("lgp");if(old)old.remove();
  var S=40,ca=5,f=document.createElementNS(NS,"filter");f.id="lgp";f.setAttribute("color-interpolation-filters","sRGB");f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width",w);f.setAttribute("height",h);f.setAttribute("filterUnits","userSpaceOnUse");
  var ch=function(sc,m,n){return '<feDisplacementMap in="SourceGraphic" in2="map" scale="'+sc+'" xChannelSelector="R" yChannelSelector="B" result="d'+n+'"/><feColorMatrix in="d'+n+'" type="matrix" values="'+m+'" result="c'+n+'"/>'};
  f.innerHTML='<feImage href="'+mapa(w,h,h/2,Math.min(h/3,18))+'" x="0" y="0" width="'+w+'" height="'+h+'" result="map"/>'+
   ch(S,"1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0",1)+ch(S-ca,"0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0",2)+ch(S-2*ca,"0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0",3)+
   '<feBlend in="c1" in2="c2" mode="screen" result="rg"/><feBlend in="rg" in2="c3" mode="screen" result="rgb"/><feGaussianBlur in="rgb" stdDeviation="1.2"/>';
  defs.appendChild(f);
  var v="url(#lgp)";hd.style.webkitBackdropFilter=v;hd.style.backdropFilter=v;
}
addEventListener("resize",function(){if(pil)vidro(true)});
})();
