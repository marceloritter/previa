/* Página de projeto: header é pílula desde o topo; cor do texto da pílula segue o fundo; mídias ausentes mostram o nome do arquivo. */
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
/* desktop: pílula desde o topo; celular (≤760): header cheio no topo e vira pílula depois de rolar a altura do header */
var cel=matchMedia("(max-width:760px)");
function estado(){var p=!cel.matches||scrollY>76;if(p!==pil){pil=p;hd.classList.toggle("pilula",p)}
  /* celular: o fundo vira pílula acompanhando o dedo (0 a 76 px de rolagem), sem salto */
  hd.style.setProperty("--p",cel.matches?Math.min(1,Math.max(0,scrollY/76)).toFixed(3):"1")}
hd.style.transition="none";pil=hd.classList.contains("pilula");estado();
requestAnimationFrame(function(){requestAnimationFrame(function(){hd.style.transition=""})});
function rolar(){estado();fundo()}
var rq=0;function rolarRaf(){if(!rq)rq=requestAnimationFrame(function(){rq=0;rolar()})}
addEventListener("scroll",rolarRaf,{passive:true});addEventListener("resize",rolar);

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
  var heroM=hero&&hero.querySelector("video,img"),mds=[].slice.call(document.querySelectorAll(".md")).filter(function(m){return !m.closest(".card")});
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
