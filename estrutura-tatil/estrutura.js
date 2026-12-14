(function(){
var d=document.createElement("dialog");d.className="cx";d.setAttribute("aria-label","Contato");
d.innerHTML='<div class="box"><button class="x" aria-label="Fechar">✕</button><h2>Vamos conversar</h2><p>Escreva direto para contato@provisorio.com ou use o formulário.</p><form><div><label>Nome</label><div class="f"></div></div><div><label>E-mail</label><div class="f"></div></div><div><label>Como posso ajudar?</label><div class="f m"></div></div><button type="button">Enviar</button></form></div>';
document.body.appendChild(d);
function open(e){if(e)e.preventDefault();var p=document.querySelector(".pill");if(p)p.classList.remove("open");d.showModal()}
document.querySelectorAll('a[href="contato.html"]').forEach(function(a){a.addEventListener("click",open)});
d.querySelector(".x").onclick=function(){d.close()};
d.addEventListener("click",function(e){if(e.target===d)d.close()});
var h=location.pathname.split("/").pop()||"index.html";
document.querySelectorAll(".pill nav a").forEach(function(a){var t=a.getAttribute("href");if(t===h||(h==="case.html"&&t==="index.html"))a.classList.add("cur")});
})();
/* Liquid Glass real: refracao + aberracao cromatica via SVG displacement em backdrop-filter (Chromium/Opera/Edge). Outros navegadores ficam com o vidro CSS. */
(function(){
var ua=navigator.userAgent;if(!/Chrome\/|Chromium\/|OPR\//.test(ua)||/Firefox/.test(ua))return;
var NS="http://www.w3.org/2000/svg";
var host=document.createElementNS(NS,"svg");host.setAttribute("width","0");host.setAttribute("height","0");host.style.cssText="position:absolute;pointer-events:none";
host.innerHTML="<defs></defs>";document.body.appendChild(host);var defs=host.firstChild;
var n=0;
function map(w,h,r,bezel){
 var s='<svg xmlns="'+NS+'" width="'+w+'" height="'+h+'"><defs><linearGradient id="r" x1="100%" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="100%"><stop offset="0" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs>'+
 '<rect width="'+w+'" height="'+h+'" fill="black"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#r)"/><rect width="'+w+'" height="'+h+'" rx="'+r+'" fill="url(#b)" style="mix-blend-mode:difference"/>'+
 '<rect x="'+bezel+'" y="'+bezel+'" width="'+(w-2*bezel)+'" height="'+(h-2*bezel)+'" rx="'+Math.max(r-bezel,2)+'" fill="hsl(0 0% 50% / .93)" style="filter:blur('+Math.round(bezel*.7)+'px)"/></svg>';
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
}
function apply(el,opt){
 var w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight);if(!w||!h)return;
 var id=el.__lgid||(el.__lgid="lg"+(++n));var old=document.getElementById(id);if(old)old.remove();
 var S=opt.scale,r=opt.radius||h/2,bz=opt.bezel||Math.min(h/3,18);
 var f=document.createElementNS(NS,"filter");f.id=id;f.setAttribute("color-interpolation-filters","sRGB");f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width",w);f.setAttribute("height",h);f.setAttribute("filterUnits","userSpaceOnUse");
 var ch=function(sc,m,res){return '<feDisplacementMap in="SourceGraphic" in2="map" scale="'+sc+'" xChannelSelector="R" yChannelSelector="B" result="d'+res+'"/><feColorMatrix in="d'+res+'" type="matrix" values="'+m+'" result="c'+res+'"/>'};
 f.innerHTML='<feImage href="'+map(w,h,r,bz)+'" x="0" y="0" width="'+w+'" height="'+h+'" result="map"/>'+
  ch(S,"1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0",1)+ch(S-opt.ca,"0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0",2)+ch(S-2*opt.ca,"0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0",3)+
  '<feBlend in="c1" in2="c2" mode="screen" result="rg"/><feBlend in="rg" in2="c3" mode="screen" result="rgb"/><feGaussianBlur in="rgb" stdDeviation="'+opt.blur+'"/>';
 defs.appendChild(f);
 var v="url(#"+id+") saturate("+opt.sat+") brightness(1.08)";
 el.style.webkitBackdropFilter=v;el.style.backdropFilter=v;
}
function watch(el,opt){apply(el,opt);if(window.ResizeObserver)new ResizeObserver(function(){apply(el,opt)}).observe(el)}
var pill=document.querySelector(".pill");
if(pill){document.documentElement.classList.add("lg");watch(pill,{scale:46,ca:5,blur:1.2,sat:1.7})}
var box=document.querySelector("dialog.cx .box"),dlg=document.querySelector("dialog.cx");
if(box&&dlg){document.documentElement.classList.add("lg");var m=new MutationObserver(function(){if(dlg.open)setTimeout(function(){watch(box,{scale:60,ca:6,blur:1.5,sat:1.7,radius:32,bezel:22})},320)});m.observe(dlg,{attributes:true,attributeFilter:["open"]})}
})();
