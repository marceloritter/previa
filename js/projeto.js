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
/* formulário do rodapé: envia pelo Web3Forms para o e-mail cadastrado na chave (sem servidor próprio).
   Sem chave, ou se o serviço falhar/demorar, abre o e-mail da pessoa com a mensagem pronta para DESTINO. */
var DESTINO="ritterdesigner@gmail.com", CHAVE_WEB3FORMS="";
function porEmail(d){location.href="mailto:"+DESTINO+"?subject="+encodeURIComponent("Contato pelo site rttr — "+d.get("nome"))+"&body="+encodeURIComponent(d.get("assunto")+"\n\n"+d.get("nome")+"\nWhatsApp: "+d.get("whatsapp")+"\nE-mail: "+d.get("email"))}
document.querySelectorAll(".fc").forEach(function(fm){
  var st=fm.querySelector(".status"),bt=fm.querySelector("button");
  fm.addEventListener("submit",function(e){
    e.preventDefault();
    if(!fm.checkValidity()){var inv=fm.querySelector(":invalid");st.className="status erro";st.textContent="Preencha todos os campos obrigatórios"+(inv&&inv.type==="email"?" com um e-mail válido.":".");if(inv)inv.focus();return}
    var d=new FormData(fm);if(d.get("_honey"))return;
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
})();
