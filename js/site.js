var NEXUS={whatsapp:"5541998952053",
// Cole aqui o endereço /exec do script que grava os contatos (ver registro-contatos.gs)
registro:""};
(function(){var b=document.querySelector(".menu-btn"),n=document.getElementById("menu");if(!b||!n)return;
function set(a){n.classList.toggle("aberto",a);b.setAttribute("aria-expanded",a);b.setAttribute("aria-label",a?"Fechar menu":"Abrir menu")}
b.addEventListener("click",function(){set(!n.classList.contains("aberto"))});
n.addEventListener("click",function(e){if(e.target.closest("a"))set(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&n.classList.contains("aberto")){set(false);b.focus()}});})();
var ano=document.getElementById("ano");if(ano)ano.textContent="© "+new Date().getFullYear()+" NEXUS. Todos os direitos reservados.";
(function(){var f=document.getElementById("form-contato");if(!f)return;
var q=new URLSearchParams(location.search).get("servico"),S={"estrategia-empresarial": "Estratégia empresarial", "governanca-conselho": "Governança e conselho administrativo", "planejamento-tributario": "Planejamento tributário", "recuperacao-tributaria": "Recuperação tributária", "controladoria-financeira": "Controladoria e gestão financeira", "estrutura-societaria-holdings": "Estrutura societária e holdings", "contabilidade": "Contabilidade"};if(q&&S[q])f.serv.value=S[q];
var ret=f.querySelector(".retorno"),bt=f.querySelector("button[type=submit]");
function texto(){return "Olá, vim pelo site da NEXUS.\nNome: "+f.nome.value+"\nTelefone: "+f.tel.value+"\n"+(f.mail.value?"E-mail: "+f.mail.value+"\n":"")+"Serviço: "+f.serv.value+"\n"+(f.msg.value?"Sobre a empresa: "+f.msg.value:"")}
function zap(){return "https://wa.me/"+NEXUS.whatsapp+"?text="+encodeURIComponent(texto())}
function aviso(t,link){ret.hidden=false;ret.textContent=t+" ";if(link){var a=document.createElement("a");a.href=link;a.target="_blank";a.rel="noopener";a.textContent="Continuar no WhatsApp";ret.appendChild(a)}}
f.addEventListener("submit",function(ev){ev.preventDefault();
if(!f.reportValidity()||f.empresa_site.value)return;
if(!NEXUS.registro){window.open(zap(),"_blank","noopener");aviso("Se o WhatsApp não abriu, use o link.",zap());return}
bt.disabled=true;aviso("Enviando...");
var d=new URLSearchParams({nome:f.nome.value,tel:f.tel.value,mail:f.mail.value,serv:f.serv.value,msg:f.msg.value});
fetch(NEXUS.registro,{method:"POST",body:d}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw 0;aviso("Mensagem recebida. Vamos retornar.",zap());f.querySelectorAll("input:not([type=checkbox]),textarea").forEach(function(e){e.defaultValue=""})}).catch(function(){aviso("Não foi possível registrar. Fale conosco direto:",zap())}).finally(function(){bt.disabled=false})});})();
(function(){var b=document.querySelectorAll(".srv"),sl=document.querySelectorAll(".slide");
function go(i){b.forEach(function(x,k){x.classList.toggle("on",k==i);x.setAttribute("aria-selected",k==i)});sl.forEach(function(x,k){x.classList.toggle("on",k==i)})}
b.forEach(function(x,i){x.setAttribute("role","tab");x.addEventListener("mouseenter",function(){if(matchMedia("(hover:hover)").matches)go(i)});x.addEventListener("click",function(){go(i)});x.addEventListener("focus",function(){go(i)})});})();

document.querySelectorAll(".faixa .it").forEach(function(a){a.addEventListener("click",function(){var s=document.querySelectorAll(".srv")[a.dataset.s];if(s)s.click()})});

document.querySelectorAll(".faixa .it").forEach(function(a){a.addEventListener("click",function(){var s=document.querySelectorAll(".srv")[a.dataset.s];if(s)s.click()})});
(function(){
function novo(id){return document.getElementById(id);}
var t=novo('cli-trilho'),ant=novo('cli-ant'),prox=novo('cli-prox'),barra=novo('cli-prog');
if(!t)return;
var itens=[].slice.call(t.querySelectorAll('.cli')),n=itens.length,i=0,parado=false,timer;
itens.slice(0,3).forEach(function(c){var d=c.cloneNode(true);d.setAttribute('aria-hidden','true');t.appendChild(d);});
function pos(k){var f=t.children;return f[k].offsetLeft-f[0].offsetLeft;}
function ir(k,suave){t.style.scrollBehavior='auto';t.scrollTo({left:pos(k),behavior:suave?'smooth':'instant'});}
function marca(){if(barra){barra.style.width=(100/n)+'%';barra.style.marginLeft=((i%n)*100/n)+'%';barra.style.transform='none';}}
function avancar(){if(i>=n){i=0;ir(0,false);}i++;ir(i,true);marca();}
function voltar(){if(i<=0){i=n;ir(n,false);}i--;ir(i,true);marca();}
function rodar(){clearInterval(timer);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;timer=setInterval(function(){if(!parado&&!document.hidden)avancar();},6000);}
if(prox)prox.addEventListener('click',function(){avancar();rodar();});
if(ant)ant.addEventListener('click',function(){voltar();rodar();});
t.addEventListener('mouseenter',function(){parado=true;});
t.addEventListener('mouseleave',function(){parado=false;});
var espera;
t.addEventListener('scroll',function(){clearTimeout(espera);espera=setTimeout(function(){var m=0,dif=1e9;for(var k=0;k<=n;k++){var x=Math.abs(pos(k)-t.scrollLeft);if(x<dif){dif=x;m=k;}}i=m;marca();},200);},{passive:true});
ir(0,false);marca();rodar();
})();
