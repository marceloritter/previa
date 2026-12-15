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
  var y=38,fb=ft.getBoundingClientRect(),hb=hero?hero.getBoundingClientRect():null;
  var escuro=(hb&&hb.top<y&&hb.bottom>y)||(fb.top<y);
  hd.classList.toggle("claro",pil&&!escuro);
}
function rolar(){
  var p=window.scrollY>4;
  if(p!==pil){pil=p;hd.classList.toggle("pilula",p);if(!p)hd.classList.remove("vidro")}
  fundo();
}
addEventListener("scroll",rolar,{passive:true});addEventListener("resize",rolar);

/* Liquid Glass: camada de vidro (refração + aberração cromática no Chromium; desfoque nos outros) que entra em fade só depois que a pílula termina de se formar */
var vd=document.createElement("span");vd.className="vd";hd.insertBefore(vd,hd.firstChild);
var ua=navigator.userAgent,ok=/Chrome\/|Chromium\/|Edg\//.test(ua)&&!/Firefox/.test(ua),NS="http://www.w3.org/2000/svg",defs=null;
function mapa(w,h,r,bz){
  var s='<svg xmlns="'+NS+'" width="'+w+'" height="'+h+'"><defs><linearGradient id="r" x1="100%" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="100%"><stop offset="0" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs>'+
  '<rect width="'+w+'" height="'+h+'" fill="black"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#r)"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#b)" style="mix-blend-mode:difference"/>'+
  '<rect x="'+bz+'" y="'+bz+'" width="'+(w-2*bz)+'" height="'+(h-2*bz)+'" rx="'+Math.max(r-bz,2)+'" fill="hsl(0 0% 50% / .9)" style="filter:blur('+Math.round(bz*.8)+'px)"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="none" stroke="#808080" stroke-width="6" style="filter:blur(1.5px)"/></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
}
function filtro(){
  if(!ok)return;
  if(!defs){var host=document.createElementNS(NS,"svg");host.setAttribute("width","0");host.setAttribute("height","0");host.style.cssText="position:absolute;pointer-events:none";host.innerHTML="<defs></defs>";document.body.appendChild(host);defs=host.firstChild}
  var w=Math.round(hd.offsetWidth),h=Math.round(hd.offsetHeight),old=document.getElementById("lgp");if(old)old.remove();
  var S=48,ca=4,f=document.createElementNS(NS,"filter");f.id="lgp";f.setAttribute("color-interpolation-filters","sRGB");f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width",w);f.setAttribute("height",h);f.setAttribute("filterUnits","userSpaceOnUse");
  var ch=function(sc,m,n){return '<feDisplacementMap in="bl" in2="map" scale="'+sc+'" xChannelSelector="R" yChannelSelector="B" result="d'+n+'"/><feColorMatrix in="d'+n+'" type="matrix" values="'+m+'" result="c'+n+'"/>'};
  f.innerHTML='<feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="bl"/><feImage href="'+mapa(w,h,h/2,Math.min(h/2.6,22))+'" x="0" y="0" width="'+w+'" height="'+h+'" result="map"/>'+
   '<feDisplacementMap in="bl" in2="map" scale="'+(-S)+'" xChannelSelector="R" yChannelSelector="B" result="rgb"/><feComposite in="rgb" in2="bl" operator="over" result="cheio"/><feColorMatrix in="cheio" type="saturate" values="1.35"/>';
  defs.appendChild(f);
  vd.style.webkitBackdropFilter=vd.style.backdropFilter="url(#lgp)";
}
hd.addEventListener("transitionend",function(e){if(e.propertyName==="width"&&pil){filtro();hd.classList.add("vidro")}});
addEventListener("resize",function(){if(pil)filtro()});
rolar();if(pil){filtro();hd.classList.add("vidro")}
/* formulário de contato: abre o e-mail com a mensagem pronta */
var fm=document.querySelector(".form");
if(fm)fm.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(fm);
  location.href="mailto:marcelo@rttr.com.br?subject="+encodeURIComponent("Contato pelo site — "+(d.get("nome")||""))+"&body="+encodeURIComponent((d.get("mensagem")||"")+"\n\n"+(d.get("nome")||"")+" · "+(d.get("email")||""));});
})();
