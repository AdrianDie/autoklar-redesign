// Autoklar AS — redesign interactivity
(function(){
  "use strict";

  /* ---------------- Service data (real content/pricing from autoklaras.no) ---------------- */
  var SERVICES = {
    utvendig: {
      label: "Utvendig",
      items: [
        { name:"Klassisk Utvendig", price:"379,-", desc:"Rask og skånsom bilvask for hverdagsbrukte biler.", features:["Avfetting","Skum forvask","Håndvask","Felgrens","Tørk","Vinduer utvendig","Utvendig sidespeil"] },
        { name:"Komplett Utvendig", price:"449,-", desc:"Grundig og skånsom rengjøring som beskytter og fremhever glansen.", features:["Avfetting","Skum forvask","Håndvask","Felgrens","Dekksider (gummifornyer)","Dørkarmer","Understellsspyling","Konserverende voks","Matter"] },
        { name:"Klassisk Polering", price:"1999,-", desc:"Gir bilen tilbake dyp glans og et velstelt utseende, uten omfattende korrigering.", features:["Komplett utvendig","Glanspolering (polish)"] },
        { name:"Komplett Polering", price:"2999,-", desc:"Full oppgradering som renser, korrigerer og fornyer lakken.", features:["Komplett utvendig","Rubbing og maskinpolering","Glanspolering (polish)"] },
        { name:"Keramisk Coating", price:"5999,-", desc:"Vår mest omfattende behandling, for maksimal glans og varig beskyttelse.", features:["Komplett utvendig","Komplett polering","Keramisk coating"] }
      ]
    },
    innvendig: {
      label: "Innvendig",
      items: [
        { name:"Klassisk Innvendig", price:"449,-", desc:"Grundig oppfriskning av kupeen for et rent og behagelig interiør.", features:["Støvsuging","Overflater","Vinduer innvendig","Matter"], note:"Ved dyrehår kommer et tillegg på 99,-" },
        { name:"Komplett Innvendig", price:"1999,-", desc:"Dyptgående rengjøring av hele kupeen, med valgfri luktrens.", features:["Seterens (stoff) / setebehandling (skinn)","Støvsuging","Interiørflater","Vinduer innvendig","Matter","Valgfritt: luktrens"], note:"Ved dyrehår kommer et tillegg på 99,-" },
        { name:"Skinn-impregnering", price:"999,-", desc:"Tilleggspakke til komplett innvendig. Beskytter skinnseter mot slitasje, smuss og væske.", features:["Ekstra beskyttelse","Forlenget levetid"] }
      ]
    },
    kombinasjon: {
      label: "Kombinasjonspakker",
      items: [
        { name:"Standard Behandling", price:"699,-", desc:"En grundig og effektiv bilvask, både innvendig og utvendig.", features:["Klassisk innvendig","Klassisk utvendig"] },
        { name:"Klassisk Klargjøring", price:"2599,-", desc:"Frisker opp bilen og gir et ryddig, velstelt utseende. Perfekt for vedlikehold eller salgsklargjøring.", features:["Klassisk innvendig/utvendig","Klassisk polering"] },
        { name:"Komplett Klargjøring", price:"3999,-", desc:"Maksimal oppfriskning med korrigering av lette riper og matthet i lakken.", features:["Komplett innvendig/utvendig","Klassisk polering"] },
        { name:"Premium Klargjøring", price:"4999,-", desc:"Eksklusiv totalbehandling for en gjennomført nybilfølelse.", features:["Komplett innvendig/utvendig","Komplett polering"] },
        { name:"Premium Pluss Klargjøring", price:"6999,-", desc:"Vår mest eksklusive totalbehandling, til et nivå som overgår nybilstandard.", features:["Komplett innvendig/utvendig","Komplett polering","Keramisk coating"] }
      ]
    },
    tillegg: {
      label: "Tilleggstjenester",
      items: [
        { name:"Dekkskift", price:"399,-", desc:"Effektivt og profesjonelt dekkskift, med kontroll av mønsterdybde og lufttrykk.", features:["Sesongklar bil","Sikkerhetskontroll"] },
        { name:"Dekkhotell m/ Dekkskift", price:"999,- / halvår", desc:"Trygg oppbevaring av hjulene dine gjennom hele sesongen, inkludert dekkskift.", features:["Lagring","Vask før lagring","Kontroll ved hvert skift"] },
        { name:"Bulkfiks", price:"Pris per forespørsel", desc:"Fjerner små bulker og skader i lakken, ofte uten lakkeringsarbeid.", features:["Parkeringsbulker","Små skader"] },
        { name:"Spør oss", price:"Åpen forespørsel", desc:"Lurer du på noe vi ikke har listet? Ta kontakt, så finner vi en løsning.", features:["Pristilbud","Veiledning"] }
      ]
    }
  };

  var CATEGORY_ORDER = ["utvendig","innvendig","kombinasjon","tillegg"];

  function renderTabs(){
    var tabsEl = document.getElementById("serviceTabs");
    tabsEl.innerHTML = "";
    CATEGORY_ORDER.forEach(function(key, i){
      var btn = document.createElement("button");
      btn.className = "tab-btn" + (i === 0 ? " active" : "");
      btn.type = "button";
      btn.setAttribute("role","tab");
      btn.setAttribute("data-cat", key);
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.textContent = SERVICES[key].label;
      btn.addEventListener("click", function(){ selectCategory(key); });
      tabsEl.appendChild(btn);
    });
  }

  function renderGrid(catKey){
    var grid = document.getElementById("serviceGrid");
    grid.innerHTML = "";
    SERVICES[catKey].items.forEach(function(item){
      var card = document.createElement("article");
      card.className = "service-card";

      var top = document.createElement("div");
      top.className = "service-card-top";
      var h3 = document.createElement("h3");
      h3.textContent = item.name;
      var price = document.createElement("span");
      price.className = "service-price";
      price.textContent = item.price;
      top.appendChild(h3);
      top.appendChild(price);
      card.appendChild(top);

      var desc = document.createElement("p");
      desc.className = "service-desc";
      desc.textContent = item.desc;
      card.appendChild(desc);

      if(item.features && item.features.length){
        var ul = document.createElement("ul");
        ul.className = "service-features";
        item.features.forEach(function(f){
          var li = document.createElement("li");
          li.textContent = f;
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      if(item.note){
        var note = document.createElement("p");
        note.className = "service-note";
        note.textContent = item.note;
        card.appendChild(note);
      }

      var cta = document.createElement("a");
      cta.className = "service-cta";
      cta.href = "#kontakt";
      cta.textContent = "Book denne →";
      card.appendChild(cta);

      grid.appendChild(card);
    });
  }

  function selectCategory(catKey){
    var buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(function(b){
      var active = b.getAttribute("data-cat") === catKey;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderGrid(catKey);
  }

  renderTabs();
  renderGrid(CATEGORY_ORDER[0]);

  /* ---------------- Mobile drawer ---------------- */
  var hamburgerBtn = document.getElementById("hamburgerBtn");
  var drawerCloseBtn = document.getElementById("drawerCloseBtn");
  var drawer = document.getElementById("mobileDrawer");
  var scrim = document.getElementById("drawerScrim");

  function openDrawer(){
    drawer.classList.add("open");
    scrim.classList.add("open");
    hamburgerBtn.setAttribute("aria-expanded","true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer(){
    drawer.classList.remove("open");
    scrim.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded","false");
    document.body.style.overflow = "";
  }
  hamburgerBtn.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape") closeDrawer();
  });

  /* ---------------- GSAP scroll reveals ---------------- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if(window.gsap && !prefersReduced){
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal-up").forEach(function(el, i){
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "expo.out",
        delay: Math.min(i * 0.04, 0.25),
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      });
    });

    gsap.to(".hero-glow", {
      y: 60,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  } else {
    document.querySelectorAll(".reveal-up").forEach(function(el){
      el.style.opacity = 1;
      el.style.transform = "none";
    });
  }

  /* ---------------- Header shrink on scroll ---------------- */
  var header = document.getElementById("siteHeader");
  var lastState = false;
  window.addEventListener("scroll", function(){
    var scrolled = window.scrollY > 12;
    if(scrolled !== lastState){
      header.style.background = scrolled ? "rgba(6,6,7,0.98)" : "rgba(6,6,7,0.92)";
      lastState = scrolled;
    }
  }, { passive: true });

})();
