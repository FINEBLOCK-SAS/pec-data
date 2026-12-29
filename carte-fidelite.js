/* Carte fidélité — Chez ma boule, de glace ! (bloc pour le site Webador) */
(function(){
  var API = "https://script.google.com/macros/s/AKfycbw0bPIMxU-r7ZNZ1dnaRRWMyRsTtrAfCuBr1dFCU0iuwt7U5VD-TuPHSz3OHoXP7Jz8/exec";
  var racine = document.getElementById("cmbg");
  if(!racine){ return; }
  var police = document.createElement("link");
  police.rel = "stylesheet";
  police.href = "https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Atkinson+Hyperlegible:wght@400;700&display=swap";
  document.head.appendChild(police);
  var style = document.createElement("style");
  style.textContent = "#cmbg{\n  --fond:#EAF6F3; --surface:#FFFFFF; --encre:#2B1B17; --doux:#6B5A54; --ligne:#CFE3DE;\n  --goyave:#E8456B; --maracudja:#F6B830; --pistache:#3FA37C; --coco:#F3ECE2;\n  --alerte:#B3261E; --alerte-fond:#FDECEA; --ok-fond:#E3F4EC;\n  --display:\"Bagel Fat One\",\"Arial Rounded MT Bold\",\"Trebuchet MS\",sans-serif;\n  --texte:\"Atkinson Hyperlegible\",\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;\n}\n#cmbg,#cmbg *,#cmbg *::before,#cmbg *::after{box-sizing:border-box}\n#cmbg{margin:0;background:var(--fond);color:var(--encre);font-family:var(--texte);font-size:17px;line-height:1.5;text-align:left}\n#cmbg .app{max-width:520px;margin:0 auto;padding:20px 16px 40px}\n#cmbg h1,#cmbg h2{font-family:var(--display);font-weight:400;line-height:1.1;margin:0}\n#cmbg h1{font-size:clamp(1.9rem,8vw,2.5rem);color:var(--goyave);margin-bottom:14px}\n#cmbg h2{font-size:1.5rem;margin-bottom:.4em}\n#cmbg p{margin:.4em 0}\n#cmbg .bloc{background:var(--surface);border-radius:22px;padding:20px;margin-bottom:16px;border:1px solid var(--ligne)}\n#cmbg label{display:block;font-weight:700;font-size:.95rem;margin:14px 0 6px}\n#cmbg input[type=text],#cmbg input[type=email],#cmbg input[type=tel],#cmbg input[type=number],#cmbg input[type=date]{\n  width:100%;font:inherit;padding:12px 14px;border-radius:14px;border:2px solid var(--ligne);background:var(--fond);color:var(--encre)}\n#cmbg input:focus-visible,#cmbg button:focus-visible,#cmbg a:focus-visible{outline:3px solid var(--maracudja);outline-offset:2px}\n#cmbg .case{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:.95rem;margin:14px 0 0}\n#cmbg .case input{width:22px;height:22px;margin-top:2px;flex:none;accent-color:var(--goyave)}\n#cmbg .deux{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}\n#cmbg .btn{display:inline-flex;align-items:center;justify-content:center;font:inherit;font-weight:700;border:0;border-radius:999px;padding:14px 22px;cursor:pointer;background:var(--goyave);color:#fff;min-height:48px;width:100%}\n#cmbg .btn.second{background:var(--coco);color:var(--encre)}\n#cmbg .btn:disabled{opacity:.55;cursor:wait}\n#cmbg .rangee{margin-top:18px}\n#cmbg .lien{background:none;border:0;color:var(--doux);text-decoration:underline;font:inherit;font-size:.9rem;cursor:pointer;padding:4px}\n#cmbg .centre{text-align:center;margin-top:14px}\n#cmbg .erreur{background:var(--alerte-fond);color:var(--alerte);border-radius:14px;padding:12px 14px;margin-top:14px;font-size:.95rem}\n#cmbg .info{background:var(--ok-fond);border-radius:14px;padding:12px 14px;margin-top:14px;font-size:.95rem}\n#cmbg .discret{color:var(--doux);font-size:.9rem}\n#cmbg .onglets{display:flex;gap:6px;margin-bottom:16px}\n#cmbg .onglets button{flex:1;font:inherit;font-size:.95rem;border:0;border-radius:999px;padding:10px 8px;background:var(--surface);color:var(--doux);cursor:pointer;border:1px solid var(--ligne)}\n#cmbg .onglets button[aria-current=\"page\"]{background:var(--encre);color:var(--fond);border-color:var(--encre);font-weight:700}\n#cmbg .jauge-avoir{font-family:var(--display);font-size:clamp(2.6rem,12vw,3.4rem);line-height:1;color:var(--pistache);margin:6px 0 2px}\n#cmbg .jauge{display:grid;gap:5px;margin:14px 0 8px}\n#cmbg .cran{height:30px;border-radius:8px;background:var(--fond);border:2px dashed var(--ligne)}\n#cmbg .cran.plein{background:var(--pistache);border:2px solid var(--pistache)}\n#cmbg .bornes{display:flex;justify-content:space-between;font-size:.9rem;color:var(--doux)}\n#cmbg .bornes strong{color:var(--encre)}\n#cmbg .avoir{border:3px dashed var(--pistache);border-radius:18px;padding:14px 16px;margin-top:12px;background:var(--ok-fond)}\n#cmbg .avoir.attente{border-color:var(--maracudja);background:var(--fond)}\n#cmbg .code{font-family:var(--display);font-size:1.6rem;letter-spacing:1px}\n#cmbg .pastille{display:inline-block;font-size:.8rem;padding:2px 9px;border-radius:999px;background:var(--coco);white-space:nowrap}\n#cmbg .pastille.dispo{background:var(--pistache);color:#fff}\n#cmbg .pastille.attente{background:var(--maracudja)}\n#cmbg .liste{list-style:none;margin:0;padding:0}\n#cmbg .liste li{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--ligne);font-size:.95rem}\n#cmbg .liste li:last-child{border-bottom:0}\n#cmbg .bienvenue{border:3px solid var(--pistache)}\n#cmbg .wa{font-weight:700;color:var(--pistache)}\n#cmbg .attente-ecran{color:var(--doux);padding:20px 0}";
  document.head.appendChild(style);
  racine.innerHTML = '<main id="cmbg-app" class="app"><p class="attente-ecran">Chargement…</p></main>';
  window.__CMBG_API = API;
})();
(function(){
"use strict";
var API = window.__CMBG_API;
if(!document.getElementById("cmbg-app")) return;
var S = { params:{nb:10,taux:7,whatsapp:"590690402891"}, tel:null, carte:null, vue:"carte", accueil:"inscription", bienvenue:false, occupe:false };
var app = document.getElementById("cmbg-app");

function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function euros(n){ return (Math.round((Number(n)||0)*100)/100).toLocaleString("fr-FR",{style:"currency",currency:"EUR"}); }
function dateFr(s){ if(!s) return "—"; var m=String(s).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3]+"/"+m[2]+"/"+m[1] : esc(s); }
function formatWa(n){ var m=String(n).match(/^(590|596|594|262|33)(\d{3})(\d{2})(\d{2})(\d{2})$/); return m ? "+"+m[1]+" "+m[2]+" "+m[3]+" "+m[4]+" "+m[5] : "+"+n; }
function lireLocal(){ try{ return localStorage.getItem("glacier-tel"); }catch(e){ return null; } }
function ecrireLocal(v){ try{ v ? localStorage.setItem("glacier-tel",v) : localStorage.removeItem("glacier-tel"); }catch(e){} }

// Appel au tableur Google (Apps Script) en arrière-plan.
var NOMS = {lireParametres:"params", inscrire:"inscrire", ouvrirCarte:"ouvrir", ajouterTicket:"ticket"};
function serveur(fn){
  var a = Array.prototype.slice.call(arguments,1), q = {action:NOMS[fn]};
  if(fn==="inscrire"){ var d=a[0]; q.prenom=d.prenom; q.nom=d.nom; q.email=d.email; q.tel=d.tel; q.reglement=d.reglement?"1":"0"; q.consentement=d.consentement?"1":"0"; }
  if(fn==="ouvrirCarte"){ q.tel=a[0]; }
  if(fn==="ajouterTicket"){ q.tel=a[0]; q.montant=a[1]; q.date=a[2]; }
  q.t = Date.now();
  return fetch(API + "?" + new URLSearchParams(q).toString(), {credentials:"omit", redirect:"follow"})
    .then(function(r){ if(!r.ok) throw new Error(); return r.json(); }, function(){ throw new Error("Connexion impossible. Vérifiez votre réseau et réessayez."); })
    .then(function(rep){ if(!rep || !rep.ok) throw new Error((rep && rep.error) || "Une erreur est survenue. Réessayez."); return rep.data; })
    .catch(function(e){ throw (e && e.message) ? e.message : "Une erreur est survenue. Réessayez."; });
}

function messageWhatsApp(){
  var wa = S.params.whatsapp;
  return "Gardez les photos de vos tickets dans votre téléphone. Le jour du retrait de votre avoir, envoyez-les toutes par WhatsApp au <strong>"+esc(formatWa(wa))+"</strong>. <a class=\"wa\" href=\"https://wa.me/"+esc(wa)+"\" target=\"_blank\" rel=\"noopener\">Ouvrir WhatsApp</a>";
}

function enCours(){ return (S.carte.tickets||[]).filter(function(t){return !t.avoir;}); }
function cumul(ts){ return ts.reduce(function(s,t){return s+(Number(t.montant)||0);},0); }
function avoirDe(total){ return Math.round(total*S.params.taux)/100; }
function pastille(a){
  var cl = a.statut==="Disponible" ? "dispo" : a.statut==="À valider" ? "attente" : "";
  var txt = a.statut==="Utilisé" && a.majLe ? "Utilisé le "+dateFr(a.majLe) : a.statut;
  return "<span class=\"pastille "+cl+"\">"+esc(txt)+"</span>";
}

/* ---------- Démarrage ---------- */
serveur("lireParametres").then(function(p){ S.params=p; }).catch(function(){}).then(function(){
  var tel = lireLocal();
  if(tel){ ouvrir(tel, true); } else { afficher(); }
});

function ouvrir(tel, silencieux){
  S.occupe=true; if(!silencieux) afficher();
  return serveur("ouvrirCarte", tel).then(function(c){
    S.tel=tel; S.carte=c; S.params=c.params; S.vue="carte"; S.occupe=false; ecrireLocal(tel); afficher();
  }).catch(function(msg){
    S.occupe=false; S.tel=null; S.carte=null; ecrireLocal(null); S.accueil="connexion"; afficher(); if(!silencieux) erreur(msg);
  });
}

function erreur(msg){ var e=document.getElementById("cm-err"); if(e){ e.textContent=msg; e.hidden=!msg; } }

/* ---------- Rendu ---------- */
function afficher(){
  if(!S.carte){ vueAccueil(); return; }
  var onglets = "<nav class=\"onglets\">"+[["carte","Ma carte"],["ticket","Ajouter un ticket"],["historique","Historique"]].map(function(o){
    return "<button data-vue=\""+o[0]+"\" "+(S.vue===o[0]?"aria-current=\"page\"":"")+">"+o[1]+"</button>";
  }).join("")+"</nav>";
  var corps = S.vue==="ticket" ? vueTicket() : S.vue==="historique" ? vueHistorique() : vueCarte();
  app.innerHTML = "<h1>Chez ma boule, de glace !</h1>" + onglets + corps;
  app.querySelectorAll("[data-vue]").forEach(function(b){ b.onclick=function(){ S.vue=b.dataset.vue; S.bienvenue=false; afficher(); }; });
  lier();
}

function vueAccueil(){
  var insc = S.accueil==="inscription";
  app.innerHTML = "<h1>Chez ma boule, de glace !</h1><p class=\"discret\" style=\"margin-top:-8px;margin-bottom:16px\">"+S.params.nb+" tickets = un avoir en marchandise de "+S.params.taux+" % de vos achats, utilisable en une seule fois.</p>" + (insc ? "<div style=\"margin:0 0 16px\"><button type=\"button\" class=\"btn\" id=\"cm-acces\">Accès à ma carte</button></div>" : "") + (insc ?
    "<form class=\"bloc\" id=\"cm-f\" novalidate><h2>Créer ma carte</h2>"+
    "<div class=\"deux\"><div><label for=\"cm-prenom\">Prénom</label><input id=\"cm-prenom\" type=\"text\" autocomplete=\"given-name\"></div>"+
    "<div><label for=\"cm-nom\">Nom</label><input id=\"cm-nom\" type=\"text\" autocomplete=\"family-name\"></div></div>"+
    "<label for=\"cm-email\">E-mail</label><input id=\"cm-email\" type=\"email\" autocomplete=\"email\">"+
    "<label for=\"cm-tel\">Téléphone</label><input id=\"cm-tel\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" placeholder=\"0690 12 34 56\">"+
    "<label class=\"case\"><input type=\"checkbox\" id=\"cm-reglement\"><span>J'accepte le règlement du programme de fidélité.</span></label>"+
    "<label class=\"case\"><input type=\"checkbox\" id=\"cm-consent\"><span>J'accepte de recevoir les offres du glacier par e-mail et SMS. Je peux me désinscrire à tout moment.</span></label>"+
    "<div id=\"cm-err\" class=\"erreur\" hidden></div>"+
    "<div class=\"rangee\"><button class=\"btn\" type=\"submit\" "+(S.occupe?"disabled":"")+">"+(S.occupe?"Création…":"Créer ma carte")+"</button></div>"+
    "<p class=\"centre discret\">Déjà une carte ? <button type=\"button\" class=\"lien\" id=\"cm-bascule\">Retrouver ma carte</button></p></form>"
  :
    "<form class=\"bloc\" id=\"cm-f\" novalidate><h2>Retrouver ma carte</h2>"+
    "<label for=\"cm-tel\">Téléphone utilisé à l'inscription</label><input id=\"cm-tel\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\">"+
    "<div id=\"cm-err\" class=\"erreur\" hidden></div>"+
    "<div class=\"rangee\"><button class=\"btn\" type=\"submit\" "+(S.occupe?"disabled":"")+">"+(S.occupe?"Recherche…":"Ouvrir ma carte")+"</button></div>"+
    "<p class=\"centre discret\">Pas encore de carte ? <button type=\"button\" class=\"lien\" id=\"cm-bascule\">Créer ma carte</button></p></form>");

  var acces=document.getElementById("cm-acces"); if(acces) acces.onclick=function(){ S.accueil="connexion"; afficher(); window.scrollTo(0,0); };
  document.getElementById("cm-bascule").onclick=function(){ S.accueil = insc ? "connexion" : "inscription"; afficher(); };
  document.getElementById("cm-f").onsubmit=function(ev){
    ev.preventDefault();
    var v=function(id){ return document.getElementById("cm-"+id).value.trim(); };
    var tel=v("tel");
    if(!insc){ ouvrir(tel,false); return; }
    var d={prenom:v("prenom"),nom:v("nom"),email:v("email"),tel:tel,
           reglement:document.getElementById("cm-reglement").checked, consentement:document.getElementById("cm-consent").checked};
    var btn=ev.target.querySelector("button[type=submit]"); btn.disabled=true; btn.textContent="Création…";
    serveur("inscrire", d).then(function(c){
      S.tel=tel; S.carte=c; S.params=c.params; S.vue="carte"; S.bienvenue=true; ecrireLocal(tel); afficher(); window.scrollTo(0,0);
    }).catch(function(msg){ btn.disabled=false; btn.textContent="Créer ma carte"; erreur(msg); });
  };
}

function vueCarte(){
  var ts=enCours(), n=ts.length, total=cumul(ts), nb=S.params.nb;
  var actifs=(S.carte.avoirs||[]).filter(function(a){ return a.statut==="À valider"||a.statut==="Disponible"; });
  var crans=""; for(var i=0;i<nb;i++) crans+="<span class=\"cran"+(i<n?" plein":"")+"\"></span>";
  var h = "";
  if(S.flash){ h += "<div class=\"info\" role=\"status\" style=\"margin:0 0 16px\">"+esc(S.flash)+"</div>"; S.flash=""; }
  if(S.bienvenue){
    h += "<section class=\"bloc bienvenue\" role=\"status\"><h2>Votre carte est créée</h2>"+
      "<p>Bienvenue "+esc(S.carte.prenom)+" "+esc(S.carte.nom)+" ! "+(S.carte.accord?"Vous recevrez nos offres.":"Vous ne recevrez pas nos offres.")+"</p>"+
      "<p>Ajoutez chaque ticket de caisse (montant et date). Au "+nb+"ᵉ ticket, vous obtenez un avoir en marchandise de "+S.params.taux+" % du total de vos achats, validé par le glacier et utilisable en une seule fois.</p>"+
      "<p class=\"discret\">"+messageWhatsApp()+"</p>"+
      "<div class=\"rangee\"><button class=\"btn second\" id=\"cm-ok-bienvenue\">C'est noté</button></div></section>";
  }
  h += "<section class=\"bloc\"><p style=\"margin-top:0\">Bonjour "+esc(S.carte.prenom)+" "+esc(S.carte.nom)+" !</p>"+
    "<p class=\"discret\" style=\"margin:12px 0 0\">Mon avoir en cours</p>"+
    "<div class=\"jauge-avoir\">"+euros(avoirDe(total))+"</div>"+
    "<p class=\"discret\">"+S.params.taux+" % de mes achats cumulés : "+euros(total)+"</p>"+
    "<div class=\"jauge\" style=\"grid-template-columns:repeat("+nb+",1fr)\" role=\"img\" aria-label=\""+n+" tickets sur "+nb+"\">"+crans+"</div>"+
    "<div class=\"bornes\"><span><strong>"+n+" ticket"+(n>1?"s":"")+"</strong> sur "+nb+"</span><span>"+(n<nb?"encore "+(nb-n)+" avant l'avoir":"")+"</span></div>"+
    "<div class=\"rangee\"><button class=\"btn\" id=\"cm-aller-ticket\">Ajouter un ticket depuis votre téléphone</button></div></section>";
  if(actifs.length){
    h += "<section class=\"bloc\"><h2>Mes avoirs</h2>"+actifs.map(function(a){
      return a.statut==="À valider"
        ? "<div class=\"avoir attente\"><div class=\"code\">"+esc(a.code)+"</div><strong>"+euros(a.montant)+" en marchandise</strong><br>"+pastille(a)+
          "<p class=\"discret\">Le glacier doit valider cet avoir avant que vous puissiez l'utiliser.</p><p class=\"discret\">"+messageWhatsApp()+"</p></div>"
        : "<div class=\"avoir\"><div class=\"code\">"+esc(a.code)+"</div><strong>"+euros(a.montant)+" en marchandise</strong><br>"+pastille(a)+
          "<p class=\"discret\"><strong>À utiliser en une seule fois.</strong> Au nom de "+esc(S.carte.prenom)+" "+esc(S.carte.nom)+". Présentez ce code en caisse ; une pièce d'identité peut vous être demandée.</p></div>";
    }).join("")+"</section>";
  }
  h += "<p class=\"centre\"><button class=\"lien\" id=\"cm-quitter\">Ce n'est pas ma carte</button></p>";
  return h;
}

function vueTicket(){
  var auj = new Date(); var iso = auj.getFullYear()+"-"+String(auj.getMonth()+1).padStart(2,"0")+"-"+String(auj.getDate()).padStart(2,"0");
  return "<form class=\"bloc\" id=\"cm-ft\" novalidate><h2>Ajouter un ticket depuis votre téléphone</h2>"+
    "<p class=\"discret\">Recopiez le total et la date imprimés sur votre ticket de caisse. Un même ticket ne peut être enregistré qu'une fois.</p>"+
    "<div class=\"deux\"><div><label for=\"cm-montant\">Montant (€)</label><input id=\"cm-montant\" type=\"number\" inputmode=\"decimal\" step=\"0.01\" min=\"0\"></div>"+
    "<div><label for=\"cm-date\">Date</label><input id=\"cm-date\" type=\"date\" max=\""+iso+"\" value=\""+iso+"\"></div></div>"+
    "<div class=\"info\">Prenez aussi ce ticket en photo et gardez-la. "+messageWhatsApp()+"</div>"+
    "<div id=\"cm-err\" class=\"erreur\" hidden></div>"+
    "<div class=\"rangee\"><button class=\"btn\" type=\"submit\">Ajouter à ma carte</button></div></form>";
}

function vueHistorique(){
  var ts=(S.carte.tickets||[]).slice().sort(function(a,b){ return String(b.date).localeCompare(String(a.date)); });
  var av=(S.carte.avoirs||[]).slice().reverse();
  return "<section class=\"bloc\"><h2>Mes tickets</h2>"+(ts.length ? "<ul class=\"liste\">"+ts.map(function(t){
      return "<li><span>"+dateFr(t.date)+"</span><span><strong>"+euros(t.montant)+"</strong> "+(t.avoir?"<span class=\"pastille\">Avoir "+esc(t.avoir)+"</span>":"<span class=\"pastille\">Carte en cours</span>")+"</span></li>";
    }).join("")+"</ul>" : "<p class=\"discret\">Aucun ticket pour l'instant. Ajoutez votre premier ticket.</p>")+"</section>"+
    "<section class=\"bloc\"><h2>Mes avoirs</h2>"+(av.length ? "<ul class=\"liste\">"+av.map(function(a){
      return "<li><span><strong>"+esc(a.code)+"</strong><br><span class=\"discret\">"+a.taux+" % de "+euros(a.base)+" · "+dateFr(a.creeLe)+"</span></span><span style=\"text-align:right\"><strong>"+euros(a.montant)+"</strong><br>"+pastille(a)+"</span></li>";
    }).join("")+"</ul>" : "<p class=\"discret\">Votre premier avoir arrive au "+S.params.nb+"ᵉ ticket.</p>")+"</section>";
}

function lier(){
  var x;
  if((x=document.getElementById("cm-aller-ticket"))) x.onclick=function(){ S.vue="ticket"; S.bienvenue=false; afficher(); };
  if((x=document.getElementById("cm-ok-bienvenue"))) x.onclick=function(){ S.bienvenue=false; afficher(); };
  if((x=document.getElementById("cm-quitter"))) x.onclick=function(){ S.tel=null; S.carte=null; S.bienvenue=false; ecrireLocal(null); S.accueil="connexion"; afficher(); };
  if((x=document.getElementById("cm-ft"))) x.onsubmit=function(ev){
    ev.preventDefault();
    var montant=document.getElementById("cm-montant").value, date=document.getElementById("cm-date").value;
    var btn=ev.target.querySelector("button[type=submit]"); btn.disabled=true; btn.textContent="Enregistrement…";
    serveur("ajouterTicket", S.tel, montant, date).then(function(r){
      S.carte=r.carte; S.params=r.carte.params; S.vue="carte";
      S.flash = r.nouvelAvoir ? "Bravo ! Vous avez obtenu un avoir de "+euros(r.nouvelAvoir.montant)+". Il sera utilisable après validation par le glacier." : "Ticket ajouté à votre carte.";
      afficher(); window.scrollTo(0,0);
    }).catch(function(msg){ btn.disabled=false; btn.textContent="Ajouter à ma carte"; erreur(msg); });
  };
}
})();
