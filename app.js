const ICONS = {
      home: '<path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" />',
      users: '<circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" />',
      droplet: '<path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z" />',
      share: '<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />',
      history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" />',
      shield: '<path d="M12 3 4 6v5c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-3Z" /><path d="M9 12h6M12 9v6" />',
      chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />',
      sync: '<path d="M20 7h-5V2M4 17h5v5" /><path d="M5.7 8A7 7 0 0 1 18 5l2 2M18.3 16A7 7 0 0 1 6 19l-2-2" />',
      settings: '<circle cx="12" cy="12" r="3" /><path d="M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.6 2.6-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V21h-3.6v-.2A2 2 0 0 0 9 19a2 2 0 0 0-2.2.4l-.1.1-2.6-2.6.1-.1a2 2 0 0 0 .4-2.2A2 2 0 0 0 2.8 13H2v-3h.8A2 2 0 0 0 4.6 8.4a2 2 0 0 0-.4-2.2l-.1-.1 2.6-2.6.1.1A2 2 0 0 0 9 4a2 2 0 0 0 1.2-1.8V2h3.6v.2A2 2 0 0 0 15 4a2 2 0 0 0 2.2-.4l.1-.1 2.6 2.6-.1.1a2 2 0 0 0-.4 2.2 2 2 0 0 0 1.8 1.6h.8v3h-.8a2 2 0 0 0-1.8 2Z" />',
      bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />',
      gauge: '<path d="M4 17a9 9 0 1 1 16 0" /><path d="m12 13 4-4M7 17h10" />',
      send: '<path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" />',
      arrow: '<path d="m15 18-6-6 6-6" />',
      menu: '<path d="M4 7h16M4 12h16M4 17h16" />',
      logout: '<path d="M10 17l5-5-5-5M15 12H3M14 3h6v18h-6" />',
      wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="20" r="1" />',
      offline: '<path d="m3 3 18 18M8.5 16a5 5 0 0 1 4.8-1.3M5 12.5a10 10 0 0 1 3-2M14 10.2a10 10 0 0 1 5 2.3" />',
      check: '<path d="m5 12 4 4L19 6" />',
      plus: '<path d="M12 5v14M5 12h14" />'
    };

    function icon(name, size = 20) {
      return '<svg aria-hidden="true" focusable="false" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
    }

    const state = {
      profile: null,
      loggedIn: false,
      accessStep: "welcome",
      screen: "dashboard",
      trail: [],
      mobileMenu: false,
      previewMode: "web",
      online: true,
      toast: "",
      water: 12450,
      capacity: 20000,
      reserve: 2350,
      reserveCapacity: 4000,
      reserveMinimum: 1200,
      schoolReserve: 900,
      schoolReserveCapacity: 2500,
      schoolReserveMinimum: 500,
      supplyRequestStatus: "Sin solicitar",
      familyConsumption: 420,
      selectedFamily: "Familia Huamán",
      searchFamily: "",
      families: [
        { id: 1, name: "Familia Huamán", person: "Luis Huamán", members: 5, quota: 520, sector: "Sector Norte" },
        { id: 2, name: "Familia Quispe", person: "Rosa Quispe", members: 4, quota: 420, sector: "Sector Centro" },
        { id: 3, name: "Familia Mamani", person: "Elena Mamani", members: 6, quota: 620, sector: "Sector Sur" },
        { id: 4, name: "Familia Flores", person: "Daniel Flores", members: 3, quota: 320, sector: "Sector Norte" }
      ],
      movements: [
        { id: 1, date: "18 nov 2026", dateISO: "2026-11-18", type: "Distribución", detail: "Familia Huamán", amount: 520, direction: "out", status: "Sincronizado" },
        { id: 2, date: "17 nov 2026", dateISO: "2026-11-17", type: "Consumo esencial", detail: "Puesto de Salud", amount: 180, direction: "out", status: "Sincronizado" },
        { id: 3, date: "15 nov 2026", dateISO: "2026-11-15", type: "Abastecimiento", detail: "Ingreso al reservorio", amount: 8000, direction: "in", status: "Sincronizado" }
      ],
      incidents: [],
      reserveRequests: [],
      maintenance: null,
      schedules: [], deliveries: [], familyDeliveries: [], claims: [], notices: [], familyChanges: [], otherServices: [], rationingActive: false,
      communityInfo: {name:"Comunidad Santa Rosa", code:"SANTA-ROSA-01", capacity:20000},
      communityContact: {name:"María Condori", phone:"999 888 777", email:"administracion@aquacomunidad.local"},
      adminName: "María Condori", adminPhone: "", adminAccountCreated: false,
      familyProfile: {name:"Luis Huamán", phone:"999 111 222", address:"Sector Norte"},
      serviceLastRecord: "18 nov 2026", reportMonth: new Date().toISOString().slice(0,7),
      lastSync: new Date().toLocaleString("es-PE")
    };

    // Persistencia local para conservar registros entre recargas (offline-first académico).
    try {
      const saved = JSON.parse(localStorage.getItem("aquacomunidad-state") || "null");
      if (saved) Object.assign(state, saved);
      // Migración: versiones anteriores guardaban movimientos en la propiedad families.
      if (!Array.isArray(state.families) || (state.families.length && !state.families[0].name)) {
        state.families = [
          { id: 1, name: "Familia Huamán", person: "Luis Huamán", members: 5, quota: 520, sector: "Sector Norte" },
          { id: 2, name: "Familia Quispe", person: "Rosa Quispe", members: 4, quota: 420, sector: "Sector Centro" },
          { id: 3, name: "Familia Mamani", person: "Elena Mamani", members: 6, quota: 620, sector: "Sector Sur" },
          { id: 4, name: "Familia Flores", person: "Daniel Flores", members: 3, quota: 320, sector: "Sector Norte" }
        ];
      }
      if (!Array.isArray(state.movements)) state.movements = [];
      if (!Array.isArray(state.incidents)) state.incidents = [];
      if (!Array.isArray(state.reserveRequests)) state.reserveRequests = [];
      if (!Number.isFinite(Number(state.reserveMinimum))) state.reserveMinimum = 1200;
      if (!Number.isFinite(Number(state.schoolReserve))) state.schoolReserve = 900;
      if (!Number.isFinite(Number(state.schoolReserveCapacity))) state.schoolReserveCapacity = 2500;
      if (!Number.isFinite(Number(state.schoolReserveMinimum))) state.schoolReserveMinimum = 500;
      if (!state.supplyRequestStatus) state.supplyRequestStatus = "Sin solicitar";
      ["schedules","deliveries","familyDeliveries","claims","notices","familyChanges","otherServices"].forEach(function(k){if(!Array.isArray(state[k])) state[k]=[];});
    } catch (e) { console.warn("No se pudo recuperar el estado local", e); }

    const NAVS = {
      admin: [
        ["dashboard", "Inicio", "home"],
        ["families", "Familias", "users"],
        ["supply", "Abastecimiento", "droplet"],
        ["distribution", "Distribución equitativa", "share"],
        ["reserve", "Reservas esenciales", "shield"],
        ["projection", "Proyección y alerta", "chart"],
        ["sync", "Sincronización offline", "sync"],
        ["incidents", "Reporte de fugas", "bell"],
        ["deliveries", "Entregas esenciales", "droplet"],
        ["maintenance", "Corte por limpieza", "settings"],
        ["requests-admin", "Solicitudes de servicios", "send"],
        ["community-notices", "Avisos y racionamiento", "bell"],
        ["history", "Historial de movimientos", "history"],
        ["settings", "Configuración", "settings"]
      ],
      family: [
        ["family-home", "Inicio", "home"],
        ["availability", "Disponibilidad", "droplet"],
        ["quota", "Mi cuota y criterio", "gauge"],
        ["family-consumption", "Consumo", "chart"],
        ["incidents", "Reportar fuga", "bell"],
        ["notices", "Avisos comunitarios", "bell"],
        ["family-history", "Historial", "history"],
        ["family-sync", "Última información offline", "sync"]
      ],
      service: [
        ["service-home", "Inicio", "home"],
        ["my-reserve", "Mi reserva", "shield"],
        ["service-consumption", "Registrar consumo", "droplet"],
        ["request", "Solicitar abastecimiento", "send"],
        ["service-history", "Solicitudes y recepción", "history"]
      ]
    };

    function setPreviewMode(mode) {
      state.previewMode = mode === "mobile" ? "mobile" : "web";
      state.mobileMenu = false;
      render();
    }

    function averageCommunityConsumption(){
      const rows=state.movements.filter(function(m){return m.type==='Consumo familiar'||m.type==='Consumo comunitario'||m.type==='Consumo esencial';});
      if(!rows.length) return 0;
      const byDay={};
      rows.forEach(function(m){const key=m.dateISO||m.date||'sin-fecha';byDay[key]=(byDay[key]||0)+(Number(m.amount)||0);});
      const total=Object.keys(byDay).reduce(function(sum,key){return sum+byDay[key];},0);
      return Math.max(1,Math.round(total/Math.max(1,Object.keys(byDay).length)));
    }
    function estimatedSupplyDate(daysRemaining) {
      const date = new Date();
      date.setDate(date.getDate() + Math.max(1, daysRemaining));
      return date.toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
    }

    function markSupplyInProgress(){state.supplyRequestStatus="En gestión";notify("Solicitud de abastecimiento marcada como en gestión");render();}

    function notify(msg) {
      state.toast = msg;
      render();
      setTimeout(function() {
        state.toast = "";
        render();
      }, 3000);
    }

    function go(next) {
      if (next !== state.screen) state.trail.push(state.screen);
      state.screen = next;
      state.mobileMenu = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    }

    function back() {
      const prev = state.trail.pop();
      if (prev) {
        state.screen = prev;
        render();
      }
    }

    function addMovement(type, detail, amount, direction) {
      state.movements.unshift({
        id: Date.now(),
        date: new Date().toLocaleDateString("es-PE"),
        dateISO: new Date().toISOString().slice(0,10),
        type: type,
        detail: detail,
        amount: amount,
        direction: direction,
        status: state.online ? "Sincronizado" : "Pendiente"
      });
    }

    function activeFamily(){return state.families.find(function(f){return f.name===state.selectedFamily;})||state.families[0]||{name:"Familia",person:"",members:1,quota:100,sector:""};}
    function familyConsumptionTotal(familyName){return state.movements.filter(function(m){return m.type==="Consumo familiar"&&m.detail===familyName;}).reduce(function(sum,m){return sum+(Number(m.amount)||0);},0);}
    function communityDailyConsumption(){
      const rows=state.movements.filter(function(m){return m.type==="Consumo familiar"||m.type==="Consumo esencial";});
      if(!rows.length)return 0;
      const byDay={}; rows.forEach(function(m){const key=m.dateISO||m.date||"sin-fecha";byDay[key]=(byDay[key]||0)+(Number(m.amount)||0);});
      const days=Object.keys(byDay); return days.length?Math.round(days.reduce(function(a,k){return a+byDay[k];},0)/days.length):0;
    }
    function serviceDailyConsumption(){
      const rows=state.movements.filter(function(m){return m.type==="Consumo esencial"&&m.detail.indexOf("Puesto de Salud")!==-1;});
      if(!rows.length)return 0; const byDay={}; rows.forEach(function(m){const k=m.dateISO||m.date||"sin-fecha";byDay[k]=(byDay[k]||0)+(Number(m.amount)||0);});
      const days=Object.keys(byDay); return days.length?Math.round(days.reduce(function(a,k){return a+byDay[k];},0)/days.length):0;
    }
    function familyRemaining(family){return Math.max(0,Number(family.quota||0)-familyConsumptionTotal(family.name));}
    function distributableWater(){return Math.max(0,Number(state.water)-Number(state.reserve)-Number(state.schoolReserve));}
    function suggestedFamilyShare(family){const totalMembers=state.families.reduce(function(sum,f){return sum+Math.max(0,Number(f.members)||0);},0);if(!totalMembers||!family)return 0;return Math.floor(distributableWater()*Math.max(0,Number(family.members)||0)/totalMembers);}

    function inputValue(id, fallback) { var el=document.getElementById(id); return el ? el.value : fallback; }
    function inputChecked(id) { var el=document.getElementById(id); return el ? el.checked : false; }

    function fmt(num) {
      return Number(num).toLocaleString("es-PE");
    }

    function badge(text, tone) {
      tone = tone || "blue";
      return '<span class="badge badge-' + tone + '"><span class="badge-dot"></span>' + text + '</span>';
    }

    function progress(val, tone) {
      tone = tone || "blue";
      const pct = Math.min(100, Math.max(0, val));
      return '<div class="progress"><span class="progress-' + tone + '" style="width:' + pct + '%"></span></div>';
    }

    function renderMovements(list, showAllBtn) {
      let rows = '<div class="empty">No hay movimientos registrados.</div>';
      if (list.length) {
        rows = list.map(function(m) {
          const ic = m.direction === "in" ? "plus" : m.direction === "out" ? "droplet" : "send";
          const sign = m.direction === "in" ? "+" : m.direction === "out" ? "−" : "";
          const stTone = m.status === "Sincronizado" ? "green" : "amber";
          return '<div class="movement">' +
            '<span class="movement-icon ' + m.direction + '">' + icon(ic) + '</span>' +
            '<div><strong>' + m.type + '</strong><small>' + m.detail + '</small></div>' +
            '<div class="movement-date"><span>' + m.date + '</span>' + badge(m.status, stTone) + '</div>' +
            '<strong class="' + m.direction + '">' + sign + fmt(m.amount) + ' L</strong>' +
          '</div>';
        }).join("");
      }

      return '<section class="panel">' +
        '<div class="panel-heading">' +
          '<div><span class="eyebrow">Actividad</span><h2>Movimientos recientes</h2></div>' +
          (showAllBtn ? '<button class="text-button" onclick="go(\'history\')">Ver historial →</button>' : '') +
        '</div>' +
        '<div class="movement-list">' + rows + '</div>' +
      '</section>';
    }

    function renderAccess() {
      if (state.accessStep === "register") return '<main class="access"><section class="access-hero"><div class="hero-content"><div class="access-logo"><span class="brand-mark large">'+icon("droplet",28)+'</span><strong>AquaComunidad</strong></div><h1>Configura tu comunidad</h1><p>Registra tu cuenta y configura los datos básicos de la comunidad y su reservorio.</p></div></section><section class="access-panel"><div class="access-card"><button class="back-link" onclick="state.accessStep=&quot;welcome&quot;;render()">'+icon('arrow',18)+' Volver</button><h2>Registro de administrador</h2><form class="form" onsubmit="handleCommunityRegister(event)"><label class="field"><span>Nombre completo del administrador</span><input id="reg-admin" autocomplete="name" required value="' + safeText(state.adminName || "") + '"></label><label class="field"><span>Teléfono</span><input id="reg-phone" type="tel" autocomplete="tel" inputmode="tel" required value="' + safeText(state.adminPhone || "") + '"></label><label class="field"><span>Nombre de la comunidad</span><input id="reg-community" required value="' + safeText(state.communityInfo.name) + '"></label><label class="field"><span>Código de comunidad</span><input id="reg-code" required value="' + safeText(state.communityInfo.code) + '"></label><label class="field"><span>Capacidad del tanque o reservorio (L)</span><input id="reg-capacity" type="number" min="1" required value="' + Number(state.communityInfo.capacity || 20000) + '"></label><label class="field"><span>Contraseña</span><input id="reg-key" type="password" autocomplete="new-password" minlength="6" required></label><button class="btn btn-primary" type="submit">Registrarme</button></form></div></section></main>';
      if (state.accessStep === "join") return '<main class="access"><section class="access-hero"><div class="hero-content"><div class="access-logo"><span class="brand-mark large">'+icon("droplet",28)+'</span><strong>AquaComunidad</strong></div><h1>Únete a tu comunidad</h1><p>Registra tu familia utilizando el código que proporciona el administrador comunitario.</p></div></section><section class="access-panel"><div class="access-card"><button class="back-link" onclick="state.accessStep=&quot;welcome&quot;;render()">'+icon('arrow',18)+' Volver</button><h2>Registro de familia</h2><form class="form" onsubmit="handleFamilyJoin(event)"><label class="field"><span>Código de comunidad</span><input id="join-code" required value="'+safeText(state.communityInfo.code)+'"></label><label class="field"><span>Nombre de la familia</span><input id="join-name" required></label><label class="field"><span>Representante</span><input id="join-person" required></label><label class="field"><span>Número de integrantes</span><input id="join-members" type="number" min="1" required></label><label class="field"><span>Sector</span><select id="join-sector"><option>Sector Norte</option><option>Sector Centro</option><option>Sector Sur</option></select></label><button class="btn btn-primary" type="submit">Registrar y continuar</button></form></div></section></main>';
      if (state.accessStep === "welcome") {
        return '<main class="access">' +
          '<section class="access-hero">' +
            '<div class="hero-rings"><span></span><span></span></div>' +
            '<div class="hero-content">' +
              '<div class="access-logo"><span class="brand-mark large">' + icon("droplet", 28) + '</span><strong>AquaComunidad</strong></div>' +
              '<span class="eyebrow light">Gestión comunitaria del agua</span>' +
              '<h1>El agua de nuestra comunidad, clara y al alcance de todos.</h1>' +
              '<p>Organiza el abastecimiento, la distribución y el cuidado del agua de manera sencilla, incluso sin conexión.</p>' +
              '<div class="hero-stat">' + icon("shield") + '<div><strong>Información segura y compartida</strong><small>Para familias, líderes y servicios esenciales</small></div></div>' +
            '</div>' +
          '</section>' +
          '<section class="access-panel">' +
            '<div class="access-card">' +
              '<span class="eyebrow">Bienvenido</span>' +
              '<h2>Ingresa a tu comunidad</h2>' +
              '<p>Prototipo de validación para la Comunidad Santa Rosa. Código de comunidad de demostración: <strong>SANTA-ROSA-01</strong>.</p>' +
              '<form class="form" onsubmit="continueAccess(event)">' +
                '<label class="field" for="community-code"><span>Código de comunidad</span><input id="community-code" name="communityCode" autocomplete="organization" placeholder="Ej. SANTA-ROSA-01" required /></label>' +
                '<label class="field" for="access-key"><span>Contraseña</span><input id="access-key" name="accessKey" type="password" autocomplete="current-password" placeholder="Ingresa tu contraseña" required /></label>' +
                '<p class="form-error" id="access-error" role="alert" aria-live="polite"></p>' +
                '<button class="btn btn-primary" type="submit">Continuar</button>' +
              '</form>' +
              '<div class="offline-note">' + icon("offline", 18) + '<span>Puedes consultar y registrar información sin conexión.</span></div>' + '<div class="access-links"><button type="button" class="text-button" onclick="state.accessStep=\'join\';render()">Registrar familia con código</button><button type="button" class="text-button" onclick="state.accessStep=\'register\';render()">Registrar nueva comunidad</button></div>' +
            '</div>' +
          '</section>' +
        '</main>';
      }

      return '<main class="access">' +
        '<section class="access-hero">' +
          '<div class="hero-rings"><span></span><span></span></div>' +
          '<div class="hero-content">' +
            '<div class="access-logo"><span class="brand-mark large">' + icon("droplet", 28) + '</span><strong>AquaComunidad</strong></div>' +
            '<span class="eyebrow light">Gestión comunitaria del agua</span>' +
            '<h1>El agua de nuestra comunidad, clara y al alcance de todos.</h1>' +
            '<p>Selecciona un rol para evaluar las funcionalidades de la plataforma.</p>' +
          '</div>' +
        '</section>' +
        '<section class="access-panel">' +
          '<div class="access-card">' +
            '<button class="back-link" onclick="state.accessStep=\'welcome\'; render()">' + icon("arrow", 18) + ' Volver</button>' +
            '<span class="eyebrow">Selecciona tu perfil</span>' +
            '<h2>¿Cómo participas en la comunidad?</h2>' +
            '<p>Accederás a las herramientas correspondientes a tu responsabilidad.</p>' +
            '<button class="profile-option" onclick="enterProfile(\'admin\')">' +
              '<span class="option-icon">' + icon("users") + '</span>' +
              '<span><strong>Líder comunitario</strong><small>Gestionar agua, familias y distribución</small></span><span>→</span>' +
            '</button>' +
            '<button class="profile-option" onclick="enterProfile(\'family\')">' +
              '<span class="option-icon">' + icon("home") + '</span>' +
              '<span><strong>Jefe de familia</strong><small>Consultar cuota, disponibilidad e historial</small></span><span>→</span>' +
            '</button>' +
            '<button class="profile-option" onclick="enterProfile(\'service\')">' +
              '<span class="option-icon">' + icon("shield") + '</span>' +
              '<span><strong>Servicio esencial</strong><small>Gestionar reserva del puesto de salud</small></span><span>→</span>' +
            '</button>' +
          '</div>' +
        '</section>' +
      '</main>';
    }

    function safeText(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
    function pageHead(title,desc){return '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver">'+icon("arrow")+'</button><div><h1>'+title+'</h1><p>'+desc+'</p></div></div></div>';}
    function listRows(items,empty){return items.length?items.map(function(x){return '<div class="extended-row"><div><strong>'+safeText(x.title||x.name||x.type||"Registro")+'</strong><small>'+safeText(x.detail||x.description||x.date||"")+'</small></div><span>'+safeText(x.status||x.time||"")+'</span></div>';}).join(""):'<div class="empty">'+empty+'</div>';}
    function field(label,id,type,value,required){return '<label class="field"><span>'+label+'</span><input id="'+id+'" type="'+(type||'text')+'" value="'+safeText(value||'')+'" '+(required===false?'':'required')+' /></label>';}
    function extraForm(action,body,button){return '<section class="panel"><form class="form" onsubmit="handleExtended(event,\''+action+'\')">'+body+'<button class="btn btn-primary" type="submit">'+(button||'Guardar')+'</button></form></section>';}
    function renderExtendedScreen(s){
      if(s==="incidents") return '<div class="content narrow">'+pageHead('Incidencias y mantenimiento de red','Registra fugas, da seguimiento a los reportes y marca las averías como atendidas.')+'<section class="panel"><form class="form" onsubmit="handleIncident(event)"><label class="field"><span>Tipo de incidencia</span><select id="incident-type"><option>Goteo menor</option><option>Fuga moderada</option><option>Rotura mayor</option></select></label>'+field('Sector o ubicación','incident-sector','text','')+'<label class="field"><span>Descripción</span><textarea id="incident-description" rows="3" required></textarea></label><button class="btn btn-primary" type="submit">Registrar incidencia</button></form></section><section class="panel"><h2>Seguimiento de incidencias</h2>'+ (state.incidents.length?state.incidents.map(function(x,i){return '<div class="extended-row"><div><strong>'+safeText(x.type)+' · '+safeText(x.sector)+'</strong><small>'+safeText(x.description)+' · '+safeText(x.date)+'</small></div><span>'+safeText(x.status)+'</span><button class="btn btn-secondary" type="button" onclick="resolveIncident('+i+')">Cerrar</button></div>';}).join(''):'<div class="empty">No hay incidencias registradas.</div>')+'</section><section class="panel"><h2>Inconformidades de familias</h2>'+listRows(state.claims,'No hay inconformidades registradas.')+'</section></div>';
      if(s==="projection") {const daily=averageCommunityConsumption(),estimated=daily>0?Math.max(0,Math.floor(state.water/daily)):null,critical=estimated!==null&&estimated<=7,pct=Math.round(state.water/state.capacity*100),requestDay=estimated!==null?Math.max(1,estimated-3):null;return '<div class="content">'+pageHead('Proyección y alertas','Estimaciones basadas únicamente en consumos registrados. Las distribuciones no se contabilizan como consumo diario.')+'<div class="projection-hero"><div><span class="eyebrow">Duración estimada</span><strong>'+(estimated===null?'Sin datos suficientes':estimated+' días')+'</strong><span>'+(daily>0?'Consumo promedio: '+fmt(daily)+' L/día':'Registra consumos para calcular una proyección confiable.')+'</span></div><div class="projection-ring"><svg aria-hidden="true" focusable="false" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:'+Math.min(314,pct*3.14)+' 314"></circle></svg><span>'+pct+'%</span></div></div><section class="panel"><h2>'+ (critical?'Alerta de abastecimiento':estimated===null?'Proyección pendiente':'Proyección estable')+'</h2><p>'+(critical?'La disponibilidad estimada es de siete días o menos. Se recomienda gestionar el próximo abastecimiento con anticipación.':estimated===null?'No se muestra una fecha inventada: primero registra consumos diarios.':'La disponibilidad supera el umbral crítico definido para la comunidad.')+'</p><p><strong>Fecha sugerida para iniciar la solicitud:</strong> '+(requestDay===null?'Pendiente de datos':new Date(Date.now()+requestDay*86400000).toLocaleDateString('es-PE'))+'</p><p><strong>Estado de solicitud:</strong> '+safeText(state.supplyRequestStatus)+'</p><button class="btn '+(state.supplyRequestStatus==='En gestión'?'btn-secondary':'btn-primary')+'" onclick="markSupplyInProgress()" '+(estimated===null||state.supplyRequestStatus==='En gestión'?'disabled':'')+'>Marcar solicitud como en gestión</button></section><section class="panel"><h2>Reservas de servicios esenciales</h2><p>Puesto de salud: '+fmt(state.reserve)+' L · mínimo '+fmt(state.reserveMinimum)+' L</p><p>Escuela: '+fmt(state.schoolReserve)+' L · mínimo '+fmt(state.schoolReserveMinimum)+' L</p>'+(state.reserve<=state.reserveMinimum||state.schoolReserve<=state.schoolReserveMinimum?'<span class="badge badge-red">Una reserva está por debajo del mínimo</span>':'<span class="badge badge-green">Reservas sobre los umbrales mínimos</span>')+'</section></div>';}
      if(s==="community-notices") return '<div class="content">'+pageHead('Avisos comunitarios y racionamiento','Publica cambios de disponibilidad, racionamiento y comunicados para todos los hogares.')+'<section class="panel"><h2>Estado de racionamiento</h2><p>Estado actual: <strong>'+(state.rationingActive?'Activo':'Normal')+'</strong></p><button class="btn '+(state.rationingActive?'btn-secondary':'btn-primary')+'" type="button" onclick="toggleRationing()">'+(state.rationingActive?'Desactivar racionamiento':'Activar racionamiento')+'</button></section>'+extraForm('notice', '<label class="field"><span>Tipo de aviso</span><select id="x-notice-type"><option>Estado de disponibilidad</option><option>Racionamiento</option><option>Interrupción programada</option><option>Actualización de reparto</option></select></label>'+field('Título','x-notice-title','text','Aviso comunitario')+'<label class="field"><span>Mensaje</span><textarea id="x-notice-detail" rows="3" required></textarea></label>','Publicar aviso')+'<section class="panel"><h2>Avisos publicados</h2>'+listRows(state.notices,'No hay avisos publicados.')+'</section></div>';
      if(s==="notices") return '<div class="content">'+pageHead('Avisos comunitarios','Información de abastecimiento, reparto, racionamiento y mantenimiento.')+(state.rationingActive?'<div class="alert alert-warning"><strong>Racionamiento activo</strong><span>Revisa los horarios y utiliza el agua de manera responsable.</span></div>':'')+'<section class="panel">'+listRows(state.notices.concat(state.schedules.map(function(x){return {title:'Horario de distribución · '+x.title,detail:x.detail,status:x.status};}),state.maintenance?[state.maintenance]:[]),'No hay avisos nuevos de la comunidad.')+'</section></div>';
      if(s==="service-history") {const items=state.movements.filter(function(m){return m.detail.indexOf('Puesto')!==-1;});return '<div class="content">'+pageHead('Historial del servicio','Consulta consumos y abastecimientos recibidos; filtra por fechas.')+'<section class="panel"><div class="form-grid">'+field('Desde','x-history-from','date','')+field('Hasta','x-history-to','date','')+'</div><button class="btn btn-secondary" onclick="filterServiceHistory()">Aplicar filtro</button><button class="btn btn-secondary" onclick="clearServiceHistory()">Limpiar</button><div id="service-history-results">'+renderMovements(items)+'</div></section>'+(state.movements.some(function(m){return m.type==='Solicitud de abastecimiento'&&m.status!=='Recibido';})?'<section class="panel"><h2>Recepción pendiente</h2><p>Confirma cuando la solicitud haya sido atendida y el agua se encuentre en la reserva del servicio.</p><button class="btn btn-primary" onclick="confirmServiceReceipt()">Confirmar recepción del abastecimiento</button></section>':'')+'</div>';}
      if(s==="distribution-history") return '<div class="content">'+pageHead('Horario y reparto de agua','Consulta los turnos publicados por la comunidad y la información de tu distribución.')+'<section class="panel"><h2>Próximos turnos</h2>'+listRows(state.schedules,'El administrador todavía no publicó horarios.')+'</section><section class="panel"><h2>Mi distribución recibida</h2>'+listRows(state.movements.filter(function(m){return m.type==="Distribución"&&(m.detail.indexOf(state.selectedFamily)>=0);}), 'No hay distribuciones registradas para tu familia.')+'</section></div>';
      if(s==="maintenance") return '<div class="content">'+pageHead('Mantenimiento del reservorio','Programa la suspensión del servicio y avisa a las familias con anticipación.')+extraForm('maintenance2',field('Fecha de inicio','x-maint-date','date',new Date().toISOString().slice(0,10))+field('Hora de inicio','x-maint-time','time','08:00')+field('Duración estimada','x-maint-duration','text','4 horas')+'<label class="field"><span>Motivo</span><select id="x-maint-type"><option>Limpieza de tanque</option><option>Cloración</option><option>Reparación mayor</option></select></label>'+'<label class="field"><span>Detalle</span><textarea id="x-maint-detail" rows="3" required></textarea></label>','Programar corte y avisar')+'<section class="panel"><h2>Programaciones y averías</h2>'+listRows(state.maintenance? [state.maintenance].concat(state.incidents):state.incidents,'No hay mantenimientos ni averías registrados.')+'<div class="form-actions"><button class="btn btn-secondary" onclick="closeMaintenance()" type="button">Cerrar mantenimiento pendiente</button></div></section></div>';
      if(s==="deliveries") return '<div class="content">'+pageHead('Entregas a servicios esenciales','Registra la cantidad entregada a cada institución y deja constancia de la operación.')+extraForm('delivery','<label class="field"><span>Institución</span><select id="x-inst"><option value="Puesto de Salud">Puesto de Salud</option><option value="Escuela">Escuela</option>'+state.otherServices.map(function(x){return '<option value="'+safeText(x.name)+'">'+safeText(x.name)+'</option>';}).join('')+'</select></label>'+field('Cantidad entregada (L)','x-delivery-amount','number','')+field('Fecha','x-delivery-date','date',new Date().toISOString().slice(0,10)),'Registrar entrega')+'<section class="panel"><h2>Entregas registradas</h2>'+listRows(state.deliveries,'No hay entregas institucionales registradas.')+'</section></div>';
      if(s==="reports") {const month=state.reportMonth||new Date().toISOString().slice(0,7),monthRows=state.movements.filter(function(x){return (x.dateISO||'').slice(0,7)===month;}),totalIn=monthRows.filter(function(x){return x.direction==='in';}).reduce(function(a,x){return a+Number(x.amount||0);},0),totalOut=monthRows.filter(function(x){return x.direction==='out';}).reduce(function(a,x){return a+Number(x.amount||0);},0);return '<div class="content">'+pageHead('Reportes y balance comunal','Resumen mensual de movimientos y descarga del padrón y registros de distribución.')+'<section class="panel"><label class="field"><span>Mes del balance</span><input type="month" value="'+month+'" onchange="state.reportMonth=this.value;render()"></label></section><div class="stats-grid three"><div class="stat-card"><div class="stat-copy"><span class="stat-label">Ingresos registrados</span><strong>'+fmt(totalIn)+' L</strong></div></div><div class="stat-card"><div class="stat-copy"><span class="stat-label">Salidas registradas</span><strong>'+fmt(totalOut)+' L</strong></div></div><div class="stat-card"><div class="stat-copy"><span class="stat-label">Saldo actual</span><strong>'+fmt(state.water)+' L</strong></div></div></div><section class="panel"><h2>Exportaciones</h2><div class="quick-actions"><button onclick="exportData(\'families\')"><span>'+icon('users')+'</span><div><strong>Exportar padrón familiar (CSV)</strong><small>Familias, integrantes, sectores y cuotas</small></div></button><button onclick="exportData(\'movements\')"><span>'+icon('chart')+'</span><div><strong>Exportar movimientos (CSV)</strong><small>Abastecimientos, consumos y repartos</small></div></button></div></section>'+renderMovements(state.movements)+'</div>';}
      if(s==="requests-admin") return '<div class="content">'+pageHead('Solicitudes de servicios esenciales','Revisa solicitudes de abastecimiento y registra su atención.')+'<section class="panel"><h2>Solicitudes recibidas</h2>'+listRows(state.movements.filter(function(m){return m.type==='Solicitud de abastecimiento';}),'No hay solicitudes pendientes.')+'</section></div>';
      if(s==="received") return '<div class="content">'+pageHead('Confirmar recepción de agua','Confirma la recepción de una entrega asignada a tu familia.')+'<section class="panel"><h2>Entregas pendientes</h2>'+(state.familyDeliveries.filter(function(x){return x.status!=="Recibido";}).map(function(x){return '<div class="extended-row"><div><strong>'+safeText(x.family)+'</strong><small>'+fmt(x.amount)+' L · '+safeText(x.date)+'</small></div><button class="btn btn-primary" onclick="confirmFamilyDelivery('+x.id+')">Confirmar recepción</button></div>';}).join('')||'<div class="empty">No hay entregas pendientes de confirmación.</div>')+'</section><section class="panel"><h2>Historial de recepción</h2>'+listRows(state.familyDeliveries.filter(function(x){return x.status==="Recibido";}).map(function(x){return {title:x.family,detail:fmt(x.amount)+' L · '+x.date,status:x.status};}),'Todavía no has confirmado entregas.')+'</section></div>';
      if(s==="claim") return '<div class="content">'+pageHead('Inconformidad sobre el reparto','Registra una observación para que el administrador pueda revisarla.')+extraForm('claim', '<label class="field"><span>Motivo</span><select id="x-claim-type"><option>Cantidad recibida diferente</option><option>Entrega no realizada</option><option>Horario incumplido</option><option>Otro</option></select></label><label class="field"><span>Descripción</span><textarea id="x-claim-detail" rows="4" required></textarea></label>','Enviar inconformidad')+'<section class="panel"><h2>Mis reportes</h2>'+listRows(state.claims,'No has registrado inconformidades.')+'</section></div>';
      if(s==="contact") return '<div class="content narrow">'+pageHead('Contacto comunitario','Datos de contacto del administrador de la comunidad.')+'<section class="panel"><h2>'+safeText(state.communityContact.name)+'</h2><p>Teléfono: '+safeText(state.communityContact.phone)+'</p><p>Correo: '+safeText(state.communityContact.email)+'</p></section></div>';
      if(s==="family-profile") return '<div class="content narrow">'+pageHead('Mi perfil familiar','Actualiza los datos de contacto de tu hogar.')+extraForm('familyprofile',field('Representante','x-fam-person','text',state.familyProfile.name)+field('Teléfono','x-fam-phone','tel',state.familyProfile.phone)+field('Sector / dirección','x-fam-address','text',state.familyProfile.address),'Guardar perfil')+'</div>';
      if(s==="recommendations") return '<div class="content">'+pageHead('Recomendaciones de uso eficiente','Consejos sencillos para aprovechar el agua disponible.')+'<section class="panel"><div class="notice"><span class="notice-icon">'+icon('droplet')+'</span><div><strong>Prioriza el consumo esencial</strong><p>Reserva agua para beber, cocinar e higiene antes de otros usos.</p></div></div><div class="notice"><span class="notice-icon">'+icon('check')+'</span><div><strong>Evita pérdidas</strong><p>Revisa grifos, conexiones y recipientes para detectar fugas.</p></div></div><div class="notice"><span class="notice-icon">'+icon('gauge')+'</span><div><strong>Planifica por día</strong><p>Distribuye tu cuota diaria para llegar al siguiente abastecimiento.</p></div></div></section></div>';
      if(s==="family-sync"||s==="service-sync") return '<div class="content narrow">'+pageHead('Estado de sincronización','Consulta la última información disponible y los registros pendientes.')+'<section class="panel"><p><strong>Última sincronización:</strong> '+safeText(state.lastSync)+'</p><p><strong>Estado:</strong> '+(state.online?'Con conexión':'Sin conexión')+'</p><p><strong>Registros pendientes:</strong> '+state.movements.filter(function(m){return m.status==='Pendiente';}).length+'</p><button class="btn btn-primary" onclick="syncNow()" '+(state.online?'':'disabled')+'>Sincronizar ahora</button></section></div>';
      return null;
    }
    function handleExtended(e,action){e.preventDefault();
      if(action==='notice'){state.notices.unshift({title:document.getElementById('x-notice-type').value+' · '+document.getElementById('x-notice-title').value,detail:document.getElementById('x-notice-detail').value,status:'Publicado'});notify('Aviso comunitario publicado');}
      if(action==='schedule'){state.schedules.unshift({title:document.getElementById('x-sector').value,detail:document.getElementById('x-date').value+' · '+document.getElementById('x-time').value+' · '+document.getElementById('x-duration').value+' · '+document.getElementById('x-notes').value,status:'Publicado'});state.notices.unshift({title:'Nuevo horario de distribución',detail:state.schedules[0].detail});notify('Horario publicado para las familias');}
      if(action==='maintenance2'){const date=document.getElementById('x-maint-date').value,time=document.getElementById('x-maint-time').value,duration=document.getElementById('x-maint-duration').value,reason=document.getElementById('x-maint-type').value,detail=document.getElementById('x-maint-detail').value.trim();if(!date||!time||!duration||!detail)return notify('Completa fecha, hora, duración y detalle');state.maintenance={title:'Corte programado · '+reason,detail:date+' · '+time+' · Duración: '+duration+' · '+detail,status:'Programado',date:date,time:time,duration:duration,reason:reason};state.notices.unshift(state.maintenance);notify('Mantenimiento programado y aviso generado para las familias');}
      if(action==='delivery'){const amount=Number(document.getElementById('x-delivery-amount').value);if(amount<=0||amount>state.water)return notify('Cantidad no válida o superior al saldo comunal');const institution=document.getElementById('x-inst').value;const item={title:institution,detail:document.getElementById('x-delivery-date').value+' · '+fmt(amount)+' L',status:'Entregado'};if(institution==='Puesto de Salud'&&state.reserve+amount>state.reserveCapacity)return notify('La entrega supera la capacidad de reserva del puesto de salud');if(institution==='Escuela'&&state.schoolReserve+amount>state.schoolReserveCapacity)return notify('La entrega supera la capacidad de reserva escolar');const other=state.otherServices.find(function(x){return x.name===institution;});if(other&&other.reserve+amount>other.capacity)return notify('La entrega supera la capacidad del servicio esencial');state.deliveries.unshift(item);state.water-=amount;if(institution==='Puesto de Salud')state.reserve+=amount;else if(institution==='Escuela')state.schoolReserve+=amount;else if(other)other.reserve+=amount;addMovement('Entrega institucional',item.title,amount,'out');notify('Entrega institucional registrada y reserva actualizada');}
      if(action==='claim'){state.claims.unshift({title:document.getElementById('x-claim-type').value,detail:document.getElementById('x-claim-detail').value,status:'Pendiente de revisión'});notify('Inconformidad enviada al administrador');}
      if(action==='familyprofile'){state.familyProfile={name:document.getElementById('x-fam-person').value,phone:document.getElementById('x-fam-phone').value,address:document.getElementById('x-fam-address').value};notify('Perfil familiar actualizado');}
      render();
    }
    function filterServiceHistory(){const from=document.getElementById('x-history-from').value,to=document.getElementById('x-history-to').value;const rows=state.movements.filter(function(m){if(m.detail.indexOf('Puesto')<0)return false;const d=m.dateISO||'';return (!from||d>=from)&&(!to||d<=to);});document.getElementById('service-history-results').innerHTML=renderMovements(rows);}
    function clearServiceHistory(){const a=document.getElementById('x-history-from'),b=document.getElementById('x-history-to');if(a)a.value='';if(b)b.value='';filterServiceHistory();}
    function resolveIncident(i){if(state.incidents[i])state.incidents[i].status='Atendida / cerrada';notify('Incidencia actualizada');render();}
    function closeMaintenance(){if(state.maintenance)state.maintenance.status='Cerrado';notify('Mantenimiento marcado como cerrado');render();}
    function confirmFamilyDelivery(id){const item=state.familyDeliveries.find(function(x){return x.id===id;});if(!item)return notify('No se encontró una entrega pendiente');item.status='Recibido';item.confirmedAt=new Date().toLocaleString('es-PE');notify('Recepción de '+fmt(item.amount)+' L confirmada');render();}
    function exportData(kind){let rows=kind==='families'?[['Familia','Representante','Integrantes','Sector','Cuota'],...state.families.map(function(f){return [f.name,f.person,f.members,f.sector,f.quota];})]:[['Fecha','Tipo','Detalle','Cantidad','Estado'],...state.movements.map(function(m){return [m.date,m.type,m.detail,m.amount,m.status];})];let csv=rows.map(function(r){return r.map(function(v){return '"'+String(v===null||v===undefined?'':v).replace(/"/g,'""')+'"';}).join(',');}).join('\\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download=kind==='families'?'padron-familiar.csv':'movimientos-agua.csv';a.click();URL.revokeObjectURL(a.href);notify('Archivo CSV generado');}

    function renderScreen() {
      const waterPct = Math.round((state.water / state.capacity) * 100);
      const reservePct = Math.round((state.reserve / state.reserveCapacity) * 100);
      const dailyAverage = averageCommunityConsumption();
      const days = dailyAverage > 0 ? Math.max(0, Math.floor(state.water / dailyAverage)) : null;
      const pending = state.movements.filter(function(m) { return m.status === "Pendiente"; }).length;
      const s = state.screen;
      const extra = renderExtendedScreen(s);
      if (extra !== null) return extra;

      if (state.profile === "admin") {
        if (s === "dashboard") {
          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><div><span class="eyebrow">'+safeText(state.communityInfo.name)+'</span><h1>Panel del líder comunitario</h1><p>Estado general del sistema hídrico comunitario.</p></div></div></div>' +
            '<div class="alert alert-info">' + icon("wifi") + '<div><strong>Información comunitaria actualizada</strong><span>' + (pending ? 'Tienes ' + pending + ' registro(s) pendiente(s) de sincronizar.' : 'Todos los registros están sincronizados.') + '</span></div>' + badge(pending ? pending + ' pendiente' : 'Al día', pending ? 'amber' : 'green') + '</div>' +
            '<div class="stats-grid">' +
              '<button class="stat-card stat-blue" onclick="go(\'projection\')"><span class="stat-icon">' + icon("droplet") + '</span><span class="stat-copy"><span class="stat-label">Agua disponible</span><strong>' + fmt(state.water) + ' L</strong><small>' + waterPct + '% del reservorio</small></span></button>' +
              '<button class="stat-card stat-' + (days !== null && days < 7 ? 'red' : 'green') + '" onclick="go(\'projection\')"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Disponibilidad estimada</span><strong>' + (days===null?'Sin datos':days+' días') + '</strong><small>' + (dailyAverage?'Consumo medio: '+fmt(dailyAverage)+' L/día':'Registra consumos para estimar') + '</small></span></button>' +
              '<button class="stat-card stat-blue" onclick="go(\'families\')"><span class="stat-icon">' + icon("users") + '</span><span class="stat-copy"><span class="stat-label">Familias registradas</span><strong>'+state.families.length+'</strong><small>'+state.families.reduce(function(a,f){return a+Number(f.members||0);},0)+' integrantes en total</small></span></button>' +
              '<button class="stat-card stat-' + (reservePct < 35 ? 'red' : 'green') + '" onclick="go(\'reserve\')"><span class="stat-icon">' + icon("shield") + '</span><span class="stat-copy"><span class="stat-label">Reserva esencial</span><strong>' + fmt(state.reserve) + ' L</strong><small>Puesto de salud · Protegida</small></span></button>' +
            '</div>' +
            '<div class="dashboard-grid">' +
              '<section class="panel">' +
                '<div class="panel-heading"><div><span class="eyebrow">Reservorio comunal</span><h2>Nivel actual</h2></div>' + badge(waterPct < 30 ? 'Nivel bajo' : 'Disponibilidad suficiente', waterPct < 30 ? 'red' : 'green') + '</div>' +
                '<div class="reservoir-visual">' +
                  '<div class="tank"><span style="height:' + waterPct + '%"><i></i><i></i><i></i></span><strong>' + waterPct + '%</strong></div>' +
                  '<div class="reservoir-data"><strong>' + fmt(state.water) + ' <small>litros</small></strong><span>de ' + fmt(state.capacity) + ' L de capacidad</span>' + progress(waterPct, waterPct < 30 ? 'red' : 'blue') + '<small>Última medición: hoy</small></div>' +
                '</div>' +
              '</section>' +
              '<section class="panel">' +
                '<div class="panel-heading"><div><span class="eyebrow">Acciones rápidas</span><h2>¿Qué deseas hacer?</h2></div></div>' +
                '<div class="quick-actions">' +
                  '<button onclick="go(\'supply\')"><span>' + icon("plus") + '</span><div><strong>Registrar abastecimiento</strong><small>Ingresar agua al reservorio</small></div></button>' +
                  '<button onclick="go(\'distribution\')"><span>' + icon("share") + '</span><div><strong>Registrar distribución</strong><small>Asignar agua a una familia</small></div></button>' +
                  '<button onclick="go(\'families\')"><span>' + icon("users") + '</span><div><strong>Consultar familias</strong><small>Ver integrantes y cuotas</small></div></button>' +
                '</div>' +
              '</section>' +
            '</div>' +
            renderMovements(state.movements.slice(0, 4), true) +
          '</div>';
        }

        if (s === "families") {
          const filtered = state.families.filter(function(f) {
            return f.name.toLowerCase().indexOf(state.searchFamily.toLowerCase()) !== -1;
          });
          const rows = filtered.map(function(f) {
            return '<div class="table-row">' +
              '<span><strong>' + f.name + '</strong><small>' + f.person + '</small></span>' +
              '<span>' + f.sector + '</span>' +
              '<span>' + f.members + ' personas</span>' +
              '<span><strong>' + f.quota + ' L</strong></span>' +
              '<span><button onclick="editFamily(\'' + f.name.replace(/\'/g, "\\'") + '\')">Editar</button> <button onclick="state.selectedFamily=\'' + f.name + '\'; go(\'distribution\')">Distribuir →</button></span>' +
            '</div>';
          }).join("");

          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Familias de la comunidad</h1><p>Consulta los integrantes y la cuota calculada para cada hogar.</p></div></div></div>' +
            '<div class="summary-strip"><div>' + icon("users") + '<span><strong>' + state.families.length + '</strong><small>registradas</small></span></div><div><span><strong>'+state.families.reduce(function(a,f){return a+Number(f.members||0);},0)+'</strong><small>integrantes</small></span></div><div><span><strong>'+(state.families.length?(state.families.reduce(function(a,f){return a+Number(f.members||0);},0)/state.families.length).toFixed(1):'0')+'</strong><small>promedio por familia</small></span></div></div>' +
            '<section class="panel">' +
              '<div class="table-toolbar"><h2>Listado de familias</h2><input aria-label="Buscar familia" placeholder="Buscar familia..." value="' + state.searchFamily + '" oninput="state.searchFamily=this.value; render()" /></div>' +
              '<div class="data-table"><div class="table-row table-head"><span>Familia</span><span>Sector</span><span>Integrantes</span><span>Cuota asignada</span><span></span></div>' + rows + '</div>' +
            '<details class="family-add"><summary>+ Registrar nueva familia</summary><form class="form" onsubmit="handleFamilyAdd(event)"><label class="field"><span>Nombre de familia</span><input id="new-family-name" required /></label><label class="field"><span>Representante</span><input id="new-family-person" required /></label><label class="field"><span>Integrantes</span><input id="new-family-members" type="number" min="1" required /></label><label class="field"><span>Sector</span><select id="new-family-sector"><option>Sector Norte</option><option>Sector Centro</option><option>Sector Sur</option></select></label><button class="btn btn-primary" type="submit">Guardar familia</button></form></details>' +
              '<section class="panel"><h2>Historial de cambios del padrón</h2>'+listRows(state.familyChanges.map(function(x){return {title:x.family,detail:x.date+' · Integrantes: '+x.previousMembers+' → '+x.newMembers+' · Cuota: '+fmt(x.previousQuota)+' → '+fmt(x.newQuota)+' L',status:'Actualizado'};}),'No hay cambios registrados en el padrón.')+'</section>' +
            '</section>' +
          '</div>';
        }

        if (s === "supply") {
          return '<div class="content narrow">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><span class="eyebrow">Gestión de agua</span><h1>Registrar abastecimiento</h1><p>Registra el ingreso de agua al reservorio comunal.</p></div></div></div>' +
            '<div class="form-layout">' +
              '<section class="panel">' +
                '<form class="form" onsubmit="handleSupply(event)">' +
                  '<div class="form-section"><span class="step">1</span><div><h2>Datos del abastecimiento</h2><p>Completa la cantidad y la fecha del ingreso.</p></div></div>' +
                  '<label class="field"><span>Cantidad de agua (litros)</span><div class="input-unit"><input id="supply-amount" type="number" min="1" value="" required /><span>L</span></div></label>' +
                  '<label class="field"><span>Fecha del abastecimiento</span><input id="supply-date" type="date" value="' + new Date().toISOString().slice(0,10) + '" required /></label>' +
                  '<label class="field"><span>Observación (opcional)</span><textarea placeholder="Ej. Abastecimiento programado por cisterna" rows="3"></textarea></label>' +
                  '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-primary">Guardar abastecimiento</button></div>' +
                '</form>' +
              '</section>' +
              '<section class="panel review-card">' +
                '<span class="eyebrow">Resumen</span><h2>Estado actual</h2>' +
                '<div class="review-line"><span>Disponibilidad actual</span><strong>' + fmt(state.water) + ' L</strong></div>' +
                '<div class="review-line"><span>Capacidad máxima</span><strong>' + fmt(state.capacity) + ' L</strong></div>' +
                '<div class="offline-note">' + icon(state.online ? "wifi" : "offline", 18) + '<span>' + (state.online ? 'Se sincronizará inmediatamente al guardar.' : 'Modo sin conexión: se guardará localmente como pendiente.') + '</span></div>' +
              '</section>' +
            '</div>' +
          '</div>';
        }

        if (s === "distribution") {
          const fam = state.families.find(function(f) { return f.name === state.selectedFamily; }) || state.families[0];
          const options = state.families.map(function(f) {
            return '<option value="' + f.name + '" ' + (f.name === fam.name ? 'selected' : '') + '>' + f.name + ' (' + f.members + ' integrantes)</option>';
          }).join("");

          return '<div class="content narrow">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><span class="eyebrow">Distribución equitativa</span><h1>Registrar distribución</h1><p>La cuota sugerida considera el número de integrantes del hogar.</p></div></div></div>' +
            '<div class="alert alert-info">' + icon("droplet") + '<div><strong>' + fmt(state.water) + ' L disponibles para distribuir</strong><span>La reserva del puesto de salud (' + fmt(state.reserve) + ' L) está protegida.</span></div></div>' +
            '<section class="panel">' +
              '<form class="form" onsubmit="handleDistribution(event)">' +
                '<label class="field"><span>Familia</span><select id="dist-family" onchange="state.selectedFamily=this.value; render()">' + options + '</select></label>' +
                '<div class="calculation">' +
                  '<div><span>Integrantes</span><strong>' + fam.members + ' personas</strong></div>' +
                  '<div><span>Cuota sugerida</span><strong>' + fmt(suggestedFamilyShare(fam)) + ' L</strong></div>' +
                  '<div><span>Cálculo</span><strong>' + fmt(distributableWater()) + ' L × ' + fam.members + ' / ' + state.families.reduce(function(sum,f){return sum+f.members;},0) + ' integrantes</strong></div>' +
                '</div>' +
                '<label class="field"><span>Cantidad a entregar (litros)</span><div class="input-unit"><input id="dist-amount" type="number" min="1" max="' + suggestedFamilyShare(fam) + '" value="' + suggestedFamilyShare(fam) + '" required /><span>L</span></div><div class="quick-actions compact"><button type="button" onclick="adjustDistribution(-10)">−10 L</button><button type="button" onclick="adjustDistribution(10)">+10 L</button></div></label>' +
                '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-primary">Guardar distribución</button></div>' +
              '</form>' +
            '</section>' +
          '</div>';
        }

        if (s === "history") {
          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Historial de movimientos</h1><p>Todos los ingresos y salidas de agua registrados.</p></div></div></div>' +
            renderMovements(state.movements) +
          '</div>';
        }

        if (s === "reserve") {
          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Reserva de servicios esenciales</h1><p>Agua protegida para garantizar la atención del puesto de salud.</p></div></div></div>' +
            '<div class="dashboard-grid">' +
              '<section class="panel">' +
                '<div class="panel-heading"><div><span class="eyebrow">Puesto de salud</span><h2>Reserva disponible</h2></div>' + badge(reservePct < 35 ? 'Atención' : 'Suficiente', reservePct < 35 ? 'red' : 'green') + '</div>' +
                '<div class="reserve-number"><span class="stat-icon">' + icon("shield", 28) + '</span><div><strong>' + fmt(state.reserve) + ' L</strong><span>de ' + fmt(state.reserveCapacity) + ' L reservados</span></div></div>' +
                progress(reservePct, reservePct < 35 ? 'red' : 'green') +
                '<div class="scale"><span>0 L</span><span>' + fmt(state.reserveCapacity) + ' L</span></div>' +
              '</section>' +
              '<section class="panel">' +
                '<div class="panel-heading"><h2>Datos operativos</h2></div>' +
                '<div class="details-grid one">' +
                  '<div><small>Capacidad protegida</small><strong>' + fmt(state.reserveCapacity) + ' L</strong></div>' +
                  '<div><small>Consumo promedio</small><strong>' + (serviceDailyConsumption()?fmt(serviceDailyConsumption())+' L/día':'Sin datos') + '</strong></div>' +
                  '<div><small>Duración estimada</small><strong>' + (serviceDailyConsumption()?Math.floor(state.reserve/serviceDailyConsumption())+' días':'Sin datos') + '</strong></div>' +
                '</div>' +
              '</section>' +
              '<section class="panel"><div class="panel-heading"><div><span class="eyebrow">Reserva escolar</span><h2>Monitoreo de nivel mínimo</h2></div>' + badge(state.schoolReserveCapacity>0&&state.schoolReserve/state.schoolReserveCapacity<=0.25?'Por debajo del 25%':'Nivel suficiente',state.schoolReserveCapacity>0&&state.schoolReserve/state.schoolReserveCapacity<=0.25?'red':'green') + '</div><div class="reserve-number"><span class="stat-icon">' + icon("shield",28) + '</span><div><strong>' + fmt(state.schoolReserve) + ' L</strong><span>de ' + fmt(state.schoolReserveCapacity) + ' L de capacidad</span></div></div>' + progress(Math.round(state.schoolReserve/state.schoolReserveCapacity*100),state.schoolReserveCapacity>0&&state.schoolReserve/state.schoolReserveCapacity<=0.25?'red':'green') + '<p>Umbral mínimo configurado: '+fmt(state.schoolReserveMinimum)+' L · Alerta visual al caer por debajo del 25% de capacidad.</p><p>'+ (state.online?'Lectura actualizada':'Modo sin conexión: se conserva la última lectura local') +'</p></section>' + state.otherServices.map(function(x){return '<section class="panel"><h2>'+safeText(x.name)+'</h2><strong>'+fmt(x.reserve)+' L</strong><p>Capacidad: '+fmt(x.capacity)+' L · Mínimo: '+fmt(x.minimum)+' L</p></section>';}).join('') +
            '</div>' +
            renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Puesto") !== -1 || m.detail.indexOf("Escuela") !== -1; })) +
          '</div>';
        }

        if (s === "incidents") {
          const incidentRows = state.incidents.length ? state.incidents.map(function(x) {
            return '<div class="notice"><span class="notice-icon">' + icon("bell") + '</span><div><strong>' + x.type + ' · ' + x.sector + '</strong><p>' + x.description + '</p><small>' + x.date + ' · ' + x.status + '</small></div></div>';
          }).join("") : '<div class="empty">Aún no se han registrado incidencias.</div>';
          return '<div class="content narrow"><div class="page-title"><div class="title-group"><div><span class="eyebrow">Mantenimiento comunitario</span><h1>Incidencias de la red</h1><p>Registra fugas y problemas para darles seguimiento.</p></div></div></div>' +
            '<section class="panel"><form class="form" onsubmit="handleIncident(event)"><label class="field"><span>Tipo de incidencia</span><select id="incident-type"><option>Goteo menor</option><option>Fuga moderada</option><option>Rotura mayor</option></select></label><label class="field"><span>Sector o ubicación</span><input id="incident-sector" required placeholder="Ej. Sector Norte" /></label><label class="field"><span>Descripción</span><textarea id="incident-description" rows="3" required placeholder="Describe lo observado"></textarea></label><button class="btn btn-primary" type="submit">Registrar incidencia</button></form></section><section class="panel"><div class="panel-heading"><h2>Incidencias registradas</h2></div>' + incidentRows + '</section></div>';
        }

        if (s === "projection") {
          const daily = communityDailyConsumption();
          const estimated = daily > 0 ? Math.floor(state.water / daily) : null;
          const critical = estimated !== null && estimated <= 7;
          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" onclick="back()" aria-label="Volver">' + icon("arrow") + '</button><div><h1>Proyección y alertas</h1><p>Estimación calculada con consumos que han sido registrados.</p></div></div></div>' +
            '<div class="projection-hero"><div><span class="eyebrow">Duración estimada</span><strong>' + (estimated === null ? 'Sin datos suficientes' : estimated + ' días') + '</strong><span>' + (daily ? 'Consumo promedio registrado: '+fmt(daily)+' L/día' : 'Registra consumos para calcular una estimación.') + '</span></div><div class="projection-ring"><svg aria-hidden="true" focusable="false" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:' + Math.min(314, waterPct * 3.14) + ' 314"></circle></svg><span>' + waterPct + '%</span></div></div>' +
            '<section class="panel"><h2>' + (critical ? 'Alerta de abastecimiento' : 'Estado de disponibilidad') + '</h2><p>' + (estimated === null ? 'No se puede estimar la duración sin consumos registrados.' : critical ? 'La disponibilidad es crítica. Se recomienda gestionar un nuevo abastecimiento.' : 'La disponibilidad estimada supera el umbral crítico de siete días.') + '</p><p><strong>Estado de solicitud:</strong> '+safeText(state.supplyRequestStatus)+'</p><button class="btn btn-primary" type="button" onclick="markSupplyInProgress()" '+(estimated===null||state.supplyRequestStatus==='En gestión'?'disabled':'')+'>Marcar solicitud como en gestión</button></section>' +
            '<section class="panel"><h2>Reservas protegidas</h2><p>Puesto de salud: '+fmt(state.reserve)+' L · mínimo '+fmt(state.reserveMinimum)+' L</p><p>Escuela: '+fmt(state.schoolReserve)+' L · mínimo '+fmt(state.schoolReserveMinimum)+' L</p></section></div>';
        }

        if (s === "settings") {
          return '<div class="content narrow"><div class="page-title"><div><h1>Configuración comunitaria</h1><p>Parámetros del reservorio y de la reserva prioritaria.</p></div></div><section class="panel"><form class="form" onsubmit="handleSettings(event)"><label class="field"><span>Capacidad del reservorio (L)</span><input id="cfg-capacity" type="number" min="1" value="' + state.capacity + '" required /></label><label class="field"><span>Capacidad de reserva esencial (L)</span><input id="cfg-reserve-capacity" type="number" min="1" value="' + state.reserveCapacity + '" required /></label><label class="field"><span>Reserva prioritaria actual (L)</span><input id="cfg-reserve" type="number" min="0" value="' + state.reserve + '" required /></label><label class="field"><span>Umbral mínimo de alerta del puesto de salud (L)</span><input id="cfg-reserve-min" type="number" min="0" value="' + state.reserveMinimum + '" required /></label><label class="field"><span>Capacidad de reserva escolar (L)</span><input id="cfg-school-capacity" type="number" min="1" value="' + state.schoolReserveCapacity + '" required /></label><label class="field"><span>Reserva escolar actual (L)</span><input id="cfg-school-reserve" type="number" min="0" value="' + state.schoolReserve + '" required /></label><label class="field"><span>Umbral mínimo escolar (L)</span><input id="cfg-school-min" type="number" min="0" value="' + state.schoolReserveMinimum + '" required /></label><h2>Otro servicio esencial (opcional)</h2><label class="field"><span>Nombre</span><input id="cfg-other-name" placeholder="Ej. Comedor comunal" /></label><label class="field"><span>Capacidad de reserva (L)</span><input id="cfg-other-capacity" type="number" min="1" /></label><label class="field"><span>Reserva inicial (L)</span><input id="cfg-other-reserve" type="number" min="0" /></label><label class="field"><span>Reserva mínima (L)</span><input id="cfg-other-minimum" type="number" min="0" /></label><label class="field"><span><input id="cfg-confirm" type="checkbox" required /> Confirmo la actualización de los parámetros físicos del reservorio.</span></label><button class="btn btn-primary" type="submit">Guardar configuración</button></form></section></div>';
        }

        if (s === "sync") {
          const syncRows = state.movements.map(function(m) {
            const done = m.status === "Sincronizado";
            return '<div><span class="sync-dot ' + (done ? 'done' : 'waiting') + '">' + icon(done ? "check" : "history", 16) + '</span><div><strong>' + m.type + '</strong><small>' + m.detail + ' · ' + m.date + '</small></div>' + badge(m.status, done ? 'green' : 'amber') + '</div>';
          }).join("");

          return '<div class="content narrow">' +
            '<div class="page-title">' +
              '<div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Sincronización</h1><p>Controla los registros guardados cuando no había conexión.</p></div></div>' +
              '<button class="btn btn-primary" onclick="syncNow()" ' + ((!state.online || pending === 0) ? 'disabled' : '') + '>' + icon("sync", 18) + ' Sincronizar ahora</button>' +
            '</div>' +
            '<section class="panel sync-status">' +
              '<span class="sync-illustration ' + (state.online ? 'online' : 'offline') + '">' + icon(state.online ? "wifi" : "offline", 34) + '</span>' +
              '<div>' + badge(state.online ? 'Con conexión' : 'Sin conexión', state.online ? 'green' : 'amber') +
                '<h2>' + (state.online ? 'Conexión activa' : 'Trabajando sin conexión') + '</h2>' +
                '<p>' + (state.online ? 'Los registros pendientes pueden sincronizarse ahora.' : 'Tus registros están guardados en este dispositivo y se enviarán al volver la señal.') + '</p><small>Última sincronización: '+safeText(state.lastSync)+'</small>' +
              '</div>' +
            '</section>' +
            '<section class="panel"><div class="panel-heading"><h2>Estado de registros (' + pending + ' pendientes)</h2></div><div class="sync-list">' + syncRows + '</div></section>' +
          '</div>';
        }

        return '<div class="content narrow">' +
          '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Configuración</h1><p>Parámetros generales de la comunidad.</p></div></div></div>' +
          '<section class="panel"><div class="form">' +
            '<label class="field"><span>Nombre de la comunidad</span><input value="' + safeText(state.communityInfo.name) + '" /></label>' +
            '<label class="field"><span>Capacidad del reservorio (L)</span><input value="' + state.capacity + '" /></label>' +
            '<button class="btn btn-primary" onclick="notify(\'Configuración guardada correctamente\')">Guardar cambios</button>' +
          '</div></section>' +
        '</div>';
      }

      if (state.profile === "family") {
        if (s === "family-home") {
          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><div><span class="eyebrow">' + safeText(activeFamily().name) + ' · '+activeFamily().members+' integrantes</span><h1>Hola, '+safeText(activeFamily().person||state.familyProfile.name)+'</h1><p>Consulta el agua disponible para tu familia y comunidad.</p></div></div></div>' +
            '<div class="alert ' + (waterPct<30?'alert-danger':'alert-success') + '">' + icon(waterPct<30?'bell':'check') + '<div><strong>' + (waterPct<30?'Alerta de bajo nivel de agua':'Tu próxima entrega está programada') + '</strong><span>' + (state.schedules.length ? state.schedules[0].detail : 'No hay un horario publicado todavía') + ' · Cuota asignada: '+fmt(activeFamily().quota)+' L</span></div>' + badge(waterPct<30?'Nivel bajo':'Información actual', waterPct<30?'red':'green') + '</div>' +
            '<div class="stats-grid">' +
              '<button class="stat-card stat-blue" onclick="go(\'availability\')"><span class="stat-icon">' + icon("droplet") + '</span><span class="stat-copy"><span class="stat-label">Agua comunitaria</span><strong>' + fmt(state.water) + ' L</strong><small>' + waterPct + '% disponible</small></span></button>' +
              '<button class="stat-card stat-green" onclick="go(\'quota\')"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Mi cuota</span><strong>'+fmt(activeFamily().quota)+' L</strong><small>Para '+activeFamily().members+' integrantes</small></span></button>' +
              '<button class="stat-card stat-blue" onclick="go(\'availability\')"><span class="stat-icon">' + icon("chart") + '</span><span class="stat-copy"><span class="stat-label">Duración estimada</span><strong>' + days + ' días</strong><small>Al consumo actual</small></span></button>' +
              '<button class="stat-card stat-blue" onclick="go(\'family-consumption\')"><span class="stat-icon">' + icon("history") + '</span><span class="stat-copy"><span class="stat-label">Consumo familiar</span><strong>' + fmt(familyConsumptionTotal(activeFamily().name)) + ' L</strong><small>Consumo registrado</small></span></button>' +
            '</div>' +
            '<div class="dashboard-grid">' +
              '<section class="panel">' +
                '<div class="panel-heading"><div><span class="eyebrow">Disponibilidad comunal</span><h2>Nivel del reservorio</h2></div>' + badge("Suficiente", "green") + '</div>' +
                '<div class="family-gauge"><div><strong>' + waterPct + '%</strong><span>disponible</span></div>' + progress(waterPct) + '<p>El agua alcanzará aproximadamente <strong>' + (days===null?'sin datos suficientes':days+' días') + '</strong>.</p></div>' +
              '</section>' +
              '<section class="panel">' +
                '<div class="panel-heading"><div><span class="eyebrow">Avisos</span><h2>Información importante</h2></div><button class="text-button" onclick="go(\'notices\')">Ver todos →</button></div>' +
                '<div class="notice"><span class="notice-icon">' + icon("bell") + '</span><div><strong>Disponibilidad de la comunidad</strong><p>Hay '+fmt(state.water)+' L disponibles de '+fmt(state.capacity)+' L.</p><small>'+safeText(state.communityInfo.name)+'</small></div></div>' +
              '</section>' +
            '</div>' +
            renderMovements(state.movements.filter(function(m) { return m.detail.indexOf(activeFamily().name) !== -1; })) +
          '</div>';
        }

        if (s === "availability") {
          return '<div class="content narrow">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Disponibilidad de agua</h1><p>Estado actual del reservorio de la comunidad.</p></div></div></div>' +
            '<div class="projection-hero">' +
              '<div><span class="eyebrow">Reservorio comunal</span><strong>' + fmt(state.water) + ' L</strong><span>de ' + fmt(state.capacity) + ' litros</span>' + progress(waterPct) + '</div>' +
              '<div class="projection-ring"><svg aria-hidden="true" focusable="false" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:' + (waterPct * 3.14) + ' 314"></circle></svg><span>' + waterPct + '%</span></div>' +
            '</div>' +
          '</div>';
        }

        if (s === "quota") {
          return '<div class="content narrow">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Mi cuota de agua</h1><p>Asignación calculada según las personas de tu hogar.</p></div></div></div>' +
            '<section class="panel quota-card"><span class="quota-icon">' + icon("droplet", 32) + '</span><span>Cuota semanal asignada</span><strong>' + fmt(activeFamily().quota) + ' L</strong>' + badge(familyRemaining(activeFamily())>0?"Cuota disponible":"Cuota consumida", familyRemaining(activeFamily())>0?"green":"amber") + progress(activeFamily().quota?100*familyRemaining(activeFamily())/activeFamily().quota:0, "green") + '</section>' +
            '<section class="panel"><div class="details-grid">' +
              '<div><small>Familia</small><strong>' + safeText(activeFamily().name) + '</strong></div>' +
              '<div><small>Integrantes</small><strong>' + activeFamily().members + ' personas</strong></div>' +
              '<div><small>Asignación por persona</small><strong>' + Math.round(activeFamily().quota/Math.max(1,activeFamily().members)) + ' L / semana</strong></div>' +
              '<div><small>Estado</small>' + badge("Confirmada", "green") + '</div>' +
            '</div></section>' +
            '<section class="panel"><h2>¿Cómo se calcula mi asignación?</h2><p>La distribución considera dos datos: la cantidad de integrantes registrados en cada familia y el agua disponible para repartir, después de proteger las reservas esenciales.</p><div class="details-grid"><div><small>Integrantes de tu hogar</small><strong>'+activeFamily().members+' personas</strong></div><div><small>Cuota familiar registrada</small><strong>'+fmt(activeFamily().quota)+' L</strong></div><div><small>Criterio aplicado</small><strong>Asignación proporcional por integrantes</strong></div></div><p class="helper-text">La cuota puede variar cuando cambia la disponibilidad comunitaria o se actualiza el padrón familiar.</p></section>' +
          '</div>';
        }

        if (s === "family-consumption") {
          return '<div class="content narrow">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Consumo familiar</h1><p>Registra el consumo diario de tu hogar para controlar tu cuota.</p></div></div></div>' +
            '<div class="stats-grid three">' +
              '<div class="stat-card stat-blue"><span class="stat-icon">' + icon("droplet") + '</span><span class="stat-copy"><span class="stat-label">Consumo semanal</span><strong>' + fmt(familyConsumptionTotal(activeFamily().name)) + ' L</strong><small>De '+fmt(activeFamily().quota)+' L asignados</small></span></div>' +
              '<div class="stat-card stat-green"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Restante estimado</span><strong>' + familyRemaining(activeFamily()) + ' L</strong><small>De la cuota semanal</small></span></div>' +
              '<div class="stat-card stat-blue"><span class="stat-icon">' + icon("users") + '</span><span class="stat-copy"><span class="stat-label">Integrantes</span><strong>5</strong><small>Personas en el hogar</small></span></div>' +
            '</div>' +
            '<section class="panel"><form class="form" onsubmit="handleFamilyConsumption(event)">' +
              '<h2>Registrar consumo de hoy</h2>' +
              '<label class="field"><span>Cantidad consumida (litros)</span><div class="input-unit"><input id="fam-cons-amount" type="number" min="1" value="" required /><span>L</span></div></label>' +
              '<button type="submit" class="btn btn-primary">Guardar consumo</button>' +
            '</form></section>' +
          '</div>';
        }

        if (s === "family-history") {
          return '<div class="content">' +
            '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Historial de mi familia</h1><p>Entregas y consumos registrados para ' + safeText(activeFamily().name) + '.</p></div></div></div>' +
            renderMovements(state.movements.filter(function(m) { return m.detail.indexOf(activeFamily().name) !== -1; })) +
          '</div>';
        }



        return '<div class="content narrow">' +
          '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Avisos comunitarios</h1><p>Comunicados sobre turnos y mantenimiento.</p></div></div></div>' +
          '<section class="panel">' +
            '<div class="notice"><span class="notice-icon">' + icon("bell") + '</span><div>' + badge("Abastecimiento", "blue") + '<strong>Nueva entrega programada</strong><p>La distribución del Sector Norte se realizará el viernes desde las 08:00 a. m.</p></div></div>' +
            '<div class="notice"><span class="notice-icon green">' + icon("check") + '</span><div>' + badge("Disponibilidad", "green") + '<strong>Nivel estable del reservorio</strong><p>La comunidad cuenta con agua para aproximadamente ' + days + ' días.</p></div></div>' +
          '</section>' +
        '</div>';
      }

      const status = state.reserve <= state.reserveMinimum ? "red" : reservePct < 55 ? "amber" : "green";
      const statusText = status === "red" ? "Reserva baja" : status === "amber" ? "Atención" : "Suficiente";

      if (s === "service-home") {
        return '<div class="content">' +
          '<div class="page-title"><div class="title-group"><div><span class="eyebrow">'+'Puesto de Salud'+'</span><h1>Panel del servicio esencial</h1><p>Monitorea la reserva prioritaria para la atención de la comunidad.</p></div></div></div>' +
          '<div class="stats-grid">' +
            '<button class="stat-card stat-' + status + '" onclick="go(\'my-reserve\')"><span class="stat-icon">' + icon("shield") + '</span><span class="stat-copy"><span class="stat-label">Mi reserva</span><strong>' + fmt(state.reserve) + ' L</strong><small>' + reservePct + '% disponible</small></span></button>' +
            '<button class="stat-card stat-' + status + '"><span class="stat-icon">' + icon("check") + '</span><span class="stat-copy"><span class="stat-label">Estado</span><strong>' + statusText + '</strong><small>Reserva prioritaria</small></span></button>' +
            '<button class="stat-card stat-blue"><span class="stat-icon">' + icon("gauge") + '</span><span class="stat-copy"><span class="stat-label">Duración estimada</span><strong>' + (serviceDailyConsumption()?Math.floor(state.reserve/serviceDailyConsumption())+' días':'Sin datos') + '</strong><small>' + (serviceDailyConsumption()?'Promedio: '+fmt(serviceDailyConsumption())+' L/día':'Registra consumos') + '</small></span></button>' +
            '<button class="stat-card stat-blue" onclick="go(\'service-consumption\')"><span class="stat-icon">' + icon("chart") + '</span><span class="stat-copy"><span class="stat-label">Consumo registrado</span><strong>' + fmt(state.movements.filter(function(m){return m.type==='Consumo esencial'&&m.detail.indexOf('Puesto de Salud')!==-1;}).reduce(function(a,m){return a+Number(m.amount||0);},0)) + ' L</strong><small>Atención e higiene</small></span></button>' +
          '</div>' +
          '<div class="dashboard-grid">' +
            '<section class="panel">' +
              '<div class="panel-heading"><div><span class="eyebrow">Reserva protegida</span><h2>Nivel actual</h2></div>' + badge(statusText, status) + '</div>' +
              '<div class="reserve-number"><span class="stat-icon">' + icon("shield", 28) + '</span><div><strong>' + fmt(state.reserve) + ' L</strong><span>de ' + fmt(state.reserveCapacity) + ' L de capacidad</span></div></div>' +
              progress(reservePct, status) +
            '</section>' +
            '<section class="panel">' +
              '<div class="panel-heading"><div><span class="eyebrow">Acciones</span><h2>Gestión del servicio</h2></div></div>' +
              '<div class="quick-actions">' +
                '<button onclick="go(\'service-consumption\')"><span>' + icon("droplet") + '</span><div><strong>Registrar consumo</strong><small>Actualizar la reserva disponible</small></div></button>' +
                '<button onclick="go(\'request\')"><span>' + icon("send") + '</span><div><strong>Solicitar abastecimiento</strong><small>Informar una necesidad prioritaria</small></div></button>' +
              '</div>' +
            '</section>' +
          '</div>' +
          renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Puesto") !== -1; })) +
        '</div>';
      }

      if (s === "my-reserve") {
        return '<div class="content narrow">' +
          '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Mi reserva</h1><p>Agua protegida para el puesto de salud.</p></div></div></div>' +
          '<div class="projection-hero">' +
            '<div><span class="eyebrow">Reserva disponible</span><strong>' + fmt(state.reserve) + ' L</strong><span>de ' + fmt(state.reserveCapacity) + ' litros protegidos · Último registro: ' + safeText(state.serviceLastRecord) + '</span>' + progress(reservePct, status) + '</div>' +
            '<div class="projection-ring"><svg aria-hidden="true" focusable="false" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle cx="60" cy="60" r="50" style="stroke-dasharray:' + (reservePct * 3.14) + ' 314"></circle></svg><span>' + reservePct + '%</span></div>' +
          '</div>' +
        '</div>';
      }

      if (s === "service-consumption") {
        return '<div class="content narrow">' +
          '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><span class="eyebrow">Puesto de salud</span><h1>Registrar consumo</h1><p>Actualiza la reserva indicando el uso realizado.</p></div></div></div>' +
          '<div class="alert alert-info">' + icon("shield") + '<div><strong>Reserva actual: ' + fmt(state.reserve) + ' L</strong><span>' + reservePct + '% de la capacidad protegida.</span></div></div>' +
          '<section class="panel"><form class="form" onsubmit="handleServiceConsumption(event)">' +
            '<label class="field"><span>Fecha de consumo</span><input id="srv-cons-date" type="date" value="' + new Date().toISOString().slice(0,10) + '" required /></label><label class="field"><span>Cantidad consumida (litros)</span><div class="input-unit"><input id="srv-cons-amount" type="number" min="1" value="" required /><span>L</span></div></label>' +
            '<label class="field"><span>Motivo del consumo</span><select id="srv-cons-reason"><option>Atención de pacientes</option><option>Higiene</option><option>Limpieza</option></select></label>' +
            '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-primary">Guardar consumo</button></div>' +
          '</form></section>' +
        '</div>';
      }

      if (s === "request") {
        return '<div class="content narrow">' +
          '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><span class="eyebrow">Abastecimiento prioritario</span><h1>Solicitar abastecimiento</h1><p>Informa al líder comunitario la necesidad del puesto de salud.</p></div></div></div>' +
          '<section class="panel"><form class="form" onsubmit="handleRequestSupply(event)">' +
            '<label class="field"><span>Cantidad solicitada (litros)</span><div class="input-unit"><input id="req-amount" type="number" min="1" value="" required /><span>L</span></div></label>' +
            '<label class="field"><span>Motivo de la solicitud</span><textarea id="req-reason" rows="3">Garantizar la atención de pacientes</textarea></label>' +
            '<label class="field"><span>Prioridad</span><select id="req-priority"><option>Alta</option><option>Normal</option></select></label>' +
            '<div class="form-actions"><button type="button" class="btn btn-secondary" onclick="back()">Cancelar</button><button type="submit" class="btn btn-danger">' + icon("send", 18) + ' Solicitar abastecimiento</button></div>' +
          '</form></section>' +
        '</div>';
      }

      return '<div class="content">' +
        '<div class="page-title"><div class="title-group"><button class="back-button" type="button" aria-label="Volver a la pantalla anterior" onclick="back()">' + icon("arrow") + '</button><div><h1>Historial del puesto de salud</h1><p>Consumos y solicitudes de abastecimiento.</p></div></div></div>' +
        renderMovements(state.movements.filter(function(m) { return m.detail.indexOf("Puesto") !== -1; })) +
        (state.movements.some(function(m){return m.type === "Solicitud de abastecimiento" && m.status !== "Recibido";}) ? '<section class="panel"><div class="panel-heading"><h2>Confirmar recepción</h2></div><p>Confirma cuando el agua solicitada haya sido entregada al servicio.</p><button class="btn btn-primary" onclick="confirmServiceReceipt()">' + icon("check") + ' Confirmar recepción del abastecimiento</button></section>' : '') +
      '</div>';
    }

    function continueAccess(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const code = form.elements.communityCode.value.trim().toUpperCase();
      const key = form.elements.accessKey.value.trim();
      const error = document.getElementById("access-error");
      if (!code || !key) {
        error.textContent = "Completa el código de comunidad y la clave de acceso.";
        return;
      }
      if (code !== String(state.communityInfo.code).toUpperCase()) { error.textContent = "El código de comunidad no corresponde a " + state.communityInfo.name + ". Verifica el código indicado."; return; }
      // Demo académica: se valida que ambos campos estén completos.
      // La autenticación real requiere un servicio/backend que este proyecto estático no incluye.
      state.accessStep = "profiles";
      render();
    }

    function handleCommunityRegister(e){e.preventDefault();const name=document.getElementById('reg-community').value.trim(),admin=document.getElementById('reg-admin').value.trim(),phone=document.getElementById('reg-phone').value.trim(),code=document.getElementById('reg-code').value.trim().toUpperCase(),capacity=Number(document.getElementById('reg-capacity').value),key=document.getElementById('reg-key').value;if(!name||!admin||!phone||!/^\+?[0-9 ()-]{7,18}$/.test(phone)||!code||!Number.isFinite(capacity)||capacity<=0||key.length<6)return notify('Completa los campos obligatorios: nombre, comunidad, teléfono, contraseña y capacidad válida');state.communityInfo={name:name,code:code,capacity:capacity};state.capacity=capacity;state.adminName=admin;state.adminPhone=phone;state.adminAccountCreated=true;state.communityContact.name=admin;state.communityContact.phone=phone;state.accessStep='welcome';notify('Cuenta de administrador y comunidad registradas correctamente. Código: '+code);render();}
    function handleFamilyJoin(e){e.preventDefault();const code=document.getElementById('join-code').value.trim().toUpperCase(),name=document.getElementById('join-name').value.trim(),person=document.getElementById('join-person').value.trim(),members=Number(document.getElementById('join-members').value);if(code!==String(state.communityInfo.code).toUpperCase())return notify('El código de comunidad no es válido');if(!name||!person||!Number.isInteger(members)||members<1)return notify('Revisa los datos de la familia');if(state.families.some(function(f){return f.name.toLowerCase()===name.toLowerCase();}))return notify('Esta familia ya está registrada');const family={id:Date.now(),name:name,person:person,members:members,quota:members*100,sector:document.getElementById('join-sector').value};state.families.push(family);state.familyProfile={name:person,phone:'',address:family.sector};state.selectedFamily=name;state.loggedIn=true;state.profile='family';state.screen='family-home';state.trail=[];notify('Familia registrada y vinculada a la comunidad');render();}
    function returnToProfileSelection() {
      // Vuelve a la pantalla de selección sin cerrar la sesión comunitaria.
      state.profile = null;
      state.loggedIn = false;
      state.accessStep = "profiles";
      state.screen = "dashboard";
      state.trail = [];
      state.mobileMenu = false;
      render();
    }

    function enterProfile(p) {
      state.profile = p;
      state.loggedIn = true;
      state.trail = [];
      state.screen = p === "admin" ? "dashboard" : p === "family" ? "family-home" : "service-home";
      render();
    }

    function toggleOnline() {
      state.online = !state.online;
      if (state.online) {
        state.movements.forEach(function(m) { if (m.status === "Pendiente") m.status = "Sincronizado"; });
        state.incidents.forEach(function(i) { if (i.status === "Pendiente") i.status = "Sincronizado"; });
        state.lastSync = new Date().toLocaleString("es-PE");
        notify("Conexión recuperada · Registros sincronizados");
      } else {
        notify("Modo sin conexión activado");
      }
      render();
    }

    function syncNow() {
      if (!state.online) return;
      state.movements.forEach(function(m) { if (m.status === "Pendiente") m.status = "Sincronizado"; });
      state.incidents.forEach(function(i) { if (i.status === "Pendiente") i.status = "Sincronizado"; });
      state.lastSync = new Date().toLocaleString("es-PE");
      notify("Todos los registros están sincronizados");
      render();
    }


    function adjustDistribution(delta){const input=document.getElementById('dist-amount');if(!input)return;const fam=state.families.find(function(f){return f.name===document.getElementById('dist-family').value;})||state.families[0];const max=suggestedFamilyShare(fam);input.value=Math.max(0,Math.min(max,Number(input.value||0)+delta));}
    function toggleRationing(){state.rationingActive=!state.rationingActive;state.notices.unshift({title:state.rationingActive?'Racionamiento activo':'Racionamiento desactivado',detail:new Date().toLocaleString('es-PE'),status:state.rationingActive?'Activo':'Normal'});notify(state.rationingActive?'Racionamiento activado':'Racionamiento desactivado');render();}

    function handleSupply(e) {
      e.preventDefault();
      const val = Number(document.getElementById("supply-amount").value);
      if (val <= 0) return notify("Ingresa una cantidad válida");
      if (val > state.capacity - state.water) return notify("La cantidad supera la capacidad disponible del reservorio");
      state.water += val;
      state.supplyRequestStatus = "Abastecimiento registrado";
      addMovement("Abastecimiento", "Ingreso al reservorio · " + document.getElementById("supply-date").value, val, "in");
      notify(state.online ? "Abastecimiento registrado correctamente" : "Guardado localmente · Pendiente de sincronizar");
      go("dashboard");
    }

    function handleDistribution(e) {
      e.preventDefault();
      const fam = document.getElementById("dist-family").value;
      const family = state.families.find(function(f){return f.name===fam;});
      if (!family) return notify("Selecciona una familia registrada");
      const val = Number(document.getElementById("dist-amount").value);
      const suggested = suggestedFamilyShare(family);
      if (val <= 0 || val > distributableWater()) return notify("La cantidad debe ser positiva y no superar el saldo distribuible");
      if (val > suggested) return notify("La cantidad supera la asignación proporcional sugerida de "+fmt(suggested)+" L");
      state.water -= val;
      family.quota = val;
      addMovement("Distribución", fam, val, "out");
      state.familyDeliveries.unshift({id:Date.now(),family:fam,amount:val,date:new Date().toISOString().slice(0,10),status:"Pendiente de confirmación"});
      notify(state.online ? "Distribución registrada correctamente" : "Guardado localmente · Pendiente de sincronizar");
      go("dashboard");
    }

    function handleFamilyConsumption(e) {
      e.preventDefault();
      const val = Number(document.getElementById("fam-cons-amount").value);
      const family = activeFamily();
      if (val <= 0 || val > familyRemaining(family)) return notify("El consumo supera la cuota familiar disponible");
      addMovement("Consumo familiar", family.name, val, "neutral");
      notify(state.online ? "Consumo familiar registrado" : "Guardado localmente · Pendiente de sincronizar");
      go("family-home");
    }

    function handleServiceConsumption(e) {
      e.preventDefault();
      const val = Number(document.getElementById("srv-cons-amount").value);
      const reason = document.getElementById("srv-cons-reason").value;
      if (val <= 0 || val > state.reserve) return notify("La cantidad debe ser positiva y no superar la reserva disponible");
      state.reserve -= val;
      state.serviceLastRecord = new Date().toLocaleString("es-PE");
      addMovement("Consumo esencial", "Puesto de salud · " + reason + " · " + document.getElementById("srv-cons-date").value, val, "out");
      notify(state.online ? "Consumo registrado correctamente" : "Guardado localmente · Pendiente de sincronizar");
      go("service-home");
    }

    function handleRequestSupply(e) {
      e.preventDefault();
      const val = Number(document.getElementById("req-amount").value);
      const reason = document.getElementById("req-reason").value;
      const priority = document.getElementById("req-priority").value;
      if (val <= 0) return notify("Ingresa una cantidad válida");
      if (state.reserve >= val) return notify("La reserva disponible todavía es suficiente; no se ha generado una solicitud de abastecimiento.");
      addMovement("Solicitud de abastecimiento", "Puesto de salud · " + reason + " · Prioridad: " + priority, val, "neutral");
      notify(state.online ? "Solicitud enviada correctamente" : "Solicitud guardada · Pendiente de sincronizar");
      go("service-history");
    }

    function editFamily(name) {
      const family = state.families.find(function(f){ return f.name === name; });
      if (!family) return;
      const person = prompt("Representante de " + family.name, family.person);
      if (person === null) return;
      const membersText = prompt("Número de integrantes", String(family.members));
      if (membersText === null) return;
      const members = Number(membersText);
      if (!person.trim() || !Number.isInteger(members) || members < 1) return notify("Datos de familia no válidos");
      const previousMembers=family.members, previousQuota=family.quota; family.person = person.trim(); family.members = members; family.quota = members * 100;
      state.familyChanges.unshift({family:family.name,date:new Date().toLocaleString("es-PE"),previousMembers:previousMembers,newMembers:members,previousQuota:previousQuota,newQuota:family.quota});
      notify("Padrón familiar actualizado y cambio registrado en el historial"); render();
    }

    function handleMaintenance(e) {
      e.preventDefault();
      state.maintenance = {date:document.getElementById("maintenance-date").value, reason:document.getElementById("maintenance-reason").value.trim()};
      notify("Mantenimiento programado y aviso publicado"); render();
    }

    function handleFamilyAdd(e) {
      e.preventDefault();
      const name = document.getElementById("new-family-name").value.trim();
      const person = document.getElementById("new-family-person").value.trim();
      const members = Number(document.getElementById("new-family-members").value);
      if (!name || !person || !Number.isInteger(members) || members < 1) return notify("Completa el nombre, representante y un número de integrantes mayor que cero");
      if (state.families.some(function(f){return f.name.toLowerCase() === name.toLowerCase();})) return notify("Ya existe una familia con ese nombre");
      state.families.push({name:name, person:person, members:members, quota:members*100, sector:document.getElementById("new-family-sector").value});
      notify("Familia registrada. Cuota sugerida calculada por integrantes."); render();
    }

    function handleIncident(e) {
      e.preventDefault();
      const sector=document.getElementById("incident-sector").value.trim(), description=document.getElementById("incident-description").value.trim();
      if(!sector||!description)return notify("Indica el sector y describe la incidencia");
      state.incidents.unshift({type:document.getElementById("incident-type").value, sector:sector, description:description, date:new Date().toLocaleString("es-PE"), status:state.online?"Sincronizado":"Pendiente"});
      notify(state.online?"Incidencia registrada correctamente":"Reporte guardado localmente · Pendiente de sincronizar"); render();
    }

    function handleSettings(e) {
      e.preventDefault();
      const cap=Number(document.getElementById("cfg-capacity").value), rcap=Number(document.getElementById("cfg-reserve-capacity").value), reserve=Number(document.getElementById("cfg-reserve").value), scap=Number(document.getElementById("cfg-school-capacity").value), sres=Number(document.getElementById("cfg-school-reserve").value), smin=Number(document.getElementById("cfg-school-min").value);
      if (!inputChecked("cfg-confirm")) return notify("Confirma la actualización de los parámetros físicos");
      if (cap < state.water || reserve > rcap || Number(inputValue("cfg-reserve-min",0) || 0) > rcap || scap < sres || smin > scap || sres < 0) return notify("Revisa los límites: la capacidad debe cubrir el agua actual y la reserva no puede superar su capacidad");
      const otherName=String(inputValue('cfg-other-name','')).trim(),otherCap=Number(inputValue('cfg-other-capacity',0)||0),otherReserve=Number(inputValue('cfg-other-reserve',0)||0),otherMin=Number(inputValue('cfg-other-minimum',0)||0);if(otherName&&(otherCap<=0||otherReserve<0||otherReserve>otherCap||otherMin>otherCap))return notify('Revisa la capacidad y los umbrales del nuevo servicio esencial');state.capacity=cap; state.reserveCapacity=rcap; state.reserve=reserve; state.reserveMinimum=Number(inputValue("cfg-reserve-min",state.reserveMinimum) || state.reserveMinimum); state.schoolReserveCapacity=scap; state.schoolReserve=sres; state.schoolReserveMinimum=smin;if(otherName){const existing=state.otherServices.find(function(x){return x.name.toLowerCase()===otherName.toLowerCase();});if(existing){existing.capacity=otherCap;existing.reserve=otherReserve;existing.minimum=otherMin;}else state.otherServices.push({name:otherName,capacity:otherCap,reserve:otherReserve,minimum:otherMin});} notify("Configuración actualizada"); render();
    }

    function confirmServiceReceipt() {
      const request=state.movements.find(function(m){return m.type === "Solicitud de abastecimiento" && m.status !== "Recibido";});
      if (!request) return notify("No hay solicitudes pendientes");
      if (Number(request.amount) > state.reserveCapacity - state.reserve) return notify("La recepción supera la capacidad disponible de la reserva");
      request.status="Recibido"; state.reserve += Number(request.amount);
      addMovement("Recepción de abastecimiento", "Puesto de salud", request.amount, "in");
      notify("Recepción confirmada y reserva actualizada"); render();
    }

    function render() {
      try { localStorage.setItem("aquacomunidad-state", JSON.stringify(state)); } catch(e) { console.warn("No se pudo guardar el estado local", e); }
      const profiles = {
        admin: { initials: "MC", name: state.communityContact.name || "María Condori", role: "Líder comunitario" },
        family: { initials: "LH", name: state.familyProfile.name || "Jefe de familia", role: "Jefe de familia" },
        service: { initials: "PS", name: "Puesto de Salud", role: "Servicio esencial" }
      };
      const profileInfo = profiles[state.profile];
      const navItems = state.profile ? NAVS[state.profile] : [];

      let mainBody = "";
      if (!state.loggedIn) {
        mainBody = renderAccess();
      } else if (!profileInfo) {
        state.loggedIn = false;
        state.accessStep = "profiles";
        mainBody = renderAccess();
      } else {
        const navButtons = navItems.map(function(item) {
          return '<button class="' + (state.screen === item[0] ? 'active' : '') + '"' + (state.screen === item[0] ? ' aria-current="page"' : '') + ' onclick="go(\'' + item[0] + '\')">' + icon(item[2]) + '<span>' + item[1] + '</span></button>';
        }).join("");

        mainBody = '<div class="product-shell">' +
          '<aside class="sidebar ' + (state.mobileMenu ? 'open' : '') + '">' +
            '<div class="brand"><span class="brand-mark">' + icon("droplet") + '</span><div><strong>AquaComunidad</strong><small>Agua que nos une</small></div></div>' +
            '<div class="profile-chip profile-' + state.profile + '"><span class="avatar">' + profileInfo.initials + '</span><div><strong>' + profileInfo.name + '</strong><small>' + profileInfo.role + '</small></div></div>' +
            '<nav aria-label="Navegación principal">' + navButtons + '</nav>' +
            '<button class="return-profiles" type="button" onclick="returnToProfileSelection()">' + icon("arrow") + '<span>Volver a selección de perfil</span></button>' +
            '<button class="logout" onclick="state.loggedIn=false; state.profile=null; state.accessStep=\'welcome\'; state.trail=[]; render()">' + icon("logout") + '<span>Cerrar sesión</span></button>' +
          '</aside>' +
          (state.mobileMenu ? '<button class="scrim" onclick="state.mobileMenu=false; render()"></button>' : '') +
          '<main class="main" id="main-content">' +
            '<div class="mobile-header">' +
              '<button type="button" aria-label="Abrir menú de navegación" aria-expanded="' + (state.mobileMenu ? 'true' : 'false') + '" onclick="state.mobileMenu=true; render()">' + icon("menu") + '</button>' +
              '<strong>AquaComunidad</strong>' +
              '<span class="status-orb ' + (state.online ? 'green' : 'amber') + '"></span>' +
            '</div>' +
            renderScreen() +
          '</main>' +
        '</div>';
      }

      try { localStorage.setItem("aquacomunidad-state", JSON.stringify(state)); } catch(e) { console.warn("No se pudo guardar el estado local", e); }
      document.getElementById("root").innerHTML =
        '<div class="app ' + (state.previewMode === "mobile" ? 'forced-mobile' : '') + '">' +
          '<header class="prototype-bar" aria-label="Selector de vista del prototipo">' +
            '<div class="brand-mini"><span class="brand-mark">' + icon("droplet", 18) + '</span><span>AquaComunidad</span></div>' +
            '<div class="mode-switch" role="group" aria-label="Cambiar vista">' +
              '<button type="button" class="' + (state.previewMode === "web" ? 'active' : '') + '" aria-pressed="' + (state.previewMode === "web") + '" onclick="setPreviewMode(\'web\')">▣ Web</button>' +
              '<button type="button" class="' + (state.previewMode === "mobile" ? 'active' : '') + '" aria-pressed="' + (state.previewMode === "mobile") + '" onclick="setPreviewMode(\'mobile\')">▯ Móvil</button>' +
            '</div>' +
            '<button class="connection-toggle ' + (state.online?'online':'offline') + '" type="button" onclick="toggleOnline()" aria-label="Cambiar estado de conexión" aria-pressed="' + state.online + '">' + icon(state.online?'wifi':'offline',16) + (state.online?'En línea':'Sin conexión') + '</button>' +
          '</header>' +
          (state.loggedIn ? '<a class="skip-link" href="#main-content">Saltar al contenido principal</a>' : '') +
          mainBody +
          (state.toast ? '<div class="toast" role="status" aria-live="polite"><span>' + icon("check", 18) + '</span>' + state.toast + '</div>' : '') +
        '</div>';
    }

    render();
