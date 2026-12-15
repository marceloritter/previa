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
  if(p!==pil){pil=p;hd.classList.toggle("pilula",p)}
  fundo();
}
addEventListener("scroll",rolar,{passive:true});addEventListener("resize",rolar);

rolar();
/* formulário de contato: abre o e-mail com a mensagem pronta */
var fm=document.querySelector(".form");
if(fm)fm.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(fm);
  location.href="mailto:marcelo@rttr.com.br?subject="+encodeURIComponent("Contato pelo site — "+(d.get("nome")||""))+"&body="+encodeURIComponent((d.get("mensagem")||"")+"\n\n"+(d.get("nome")||"")+" · "+(d.get("email")||""));});
})();
