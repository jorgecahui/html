// ============================================================
//  PACHA SUITE · script.js (Versión sincronizada con admin)
// ============================================================

// ============================================================
//  DATOS DE HABITACIONES - Sincronizados con el panel admin
// ============================================================

function cargarHabitacionesDesdeAdmin() {
  const stored = localStorage.getItem('pacha_rooms_data');
  if (stored) {
    const rooms = JSON.parse(stored);
    console.log(`📦 Cargadas ${rooms.length} habitaciones desde el panel admin`);
    return rooms;
  }
  console.warn('⚠️ No se encontraron datos del admin, usando datos por defecto');
  return getDefaultRoomsData();
}

function getDefaultRoomsData() {
  return [
    { id: 'room-simple-01', number: '101', name: 'Habitación Simple', type: 'simple', typeLabel: 'Simple', capacity: 1, pricePerNight: 60, size: 18, beds: '1 cama individual', estado: 'libre', description: 'Habitación acogedora y funcional.', amenities: ['WiFi', 'Cable / Netflix', 'Baño privado'], images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop'] },
    { id: 'room-doble-01', number: '205', name: 'Habitación Doble', type: 'doble', typeLabel: 'Doble', capacity: 2, pricePerNight: 90, size: 22, beds: '2 camas individuales', estado: 'libre', description: 'Espacio cómodo para dos personas.', amenities: ['WiFi', 'Cable / Netflix', 'Baño privado'], images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop'] },
    { id: 'room-matrimonial-01', number: '201', name: 'Habitación Matrimonial', type: 'matrimonial', typeLabel: 'Matrimonial', capacity: 2, pricePerNight: 90, size: 24, beds: '1 cama matrimonial', estado: 'libre', description: 'Habitación con cama matrimonial.', amenities: ['WiFi', 'Cable / Netflix', 'Baño privado', 'Buffet Andino'], images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop'] },
    { id: 'room-triple-01', number: '301', name: 'Habitación Triple', type: 'triple', typeLabel: 'Triple', capacity: 3, pricePerNight: 140, size: 32, beds: '1 cama matrimonial + 1 individual', estado: 'libre', description: 'Ideal para grupos o familias.', amenities: ['WiFi', 'Cable / Netflix', 'Baño privado', 'Buffet Andino'], images: ['https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop'] },
    { id: 'room-cuadruple-01', number: '401', name: 'Habitación Cuádruple', type: 'cuadruple', typeLabel: 'Cuádruple', capacity: 4, pricePerNight: 160, size: 42, beds: '2 camas matrimoniales', estado: 'libre', description: 'Amplia para familias de 4 personas.', amenities: ['WiFi', 'Cable / Netflix', 'Baño privado', 'Buffet Andino', 'Cochera externa'], images: ['https://images.unsplash.com/photo-1631049552240-59c37f38802b?q=80&w=2070&auto=format&fit=crop'] }
  ];
}

// Variable global que se actualiza desde localStorage
let ROOMS_DATA = cargarHabitacionesDesdeAdmin();

// ── Servicios extra opcionales (add-ons) ──────────────────────
// El huésped puede agregar estos servicios al seleccionar habitación.
// pricePerNight: costo adicional por noche por cada servicio.
const EXTRAS_DATA = [
  { id: 'buffet',   icon: '🍳', label: 'Buffet Andino',    pricePerNight: 15, desc: 'Desayuno buffet andino incluido' },
  { id: 'cochera',  icon: '🅿️', label: 'Cochera externa',  pricePerNight: 10, desc: 'Estacionamiento seguro 24h' },
  { id: 'cable',    icon: '📺', label: 'Cable / Netflix',  pricePerNight: 8,  desc: 'TV por cable con streaming' },
  { id: 'spa',      icon: '🧖', label: 'Servicio de spa',  pricePerNight: 20, desc: 'Acceso diario al spa del hotel' },
];

// Escuchar cambios en localStorage (cuando el admin sincroniza)
window.addEventListener('storage', function(e) {
  if (e.key === 'pacha_rooms_data') {
    console.log('🔄 Detectada sincronización del admin, actualizando datos...');
    ROOMS_DATA = cargarHabitacionesDesdeAdmin();
    if (document.getElementById('roomsList')) {
      location.reload();
    }
  }
});

// ── Prefijos telefónicos ──
const COUNTRY_CODES = [
  { code: '+51', flag: '🇵🇪', name: 'Perú' },
  { code: '+591', flag: '🇧🇴', name: 'Bolivia' },
  { code: '+56', flag: '🇨🇱', name: 'Chile' },
  { code: '+54', flag: '🇦🇷', name: 'Argentina' },
  { code: '+55', flag: '🇧🇷', name: 'Brasil' },
  { code: '+57', flag: '🇨🇴', name: 'Colombia' },
  { code: '+593', flag: '🇪🇨', name: 'Ecuador' },
  { code: '+58', flag: '🇻🇪', name: 'Venezuela' },
  { code: '+595', flag: '🇵🇾', name: 'Paraguay' },
  { code: '+598', flag: '🇺🇾', name: 'Uruguay' },
  { code: '+1', flag: '🇺🇸', name: 'EE.UU./Canadá' },
  { code: '+34', flag: '🇪🇸', name: 'España' },
  { code: '+52', flag: '🇲🇽', name: 'México' },
];

// ── LocalStorage ──
const Storage = {
  saveSearch(d) { localStorage.setItem('hotel_search', JSON.stringify(d)); },
  getSearch() { const d = localStorage.getItem('hotel_search'); return d ? JSON.parse(d) : null; },
  saveRoom(d) { localStorage.setItem('hotel_room', JSON.stringify(d)); },
  getRoom() { const d = localStorage.getItem('hotel_room'); return d ? JSON.parse(d) : null; },
  saveGuests(d) { localStorage.setItem('hotel_guests', JSON.stringify(d)); },
  getGuests() { const d = localStorage.getItem('hotel_guests'); return d ? JSON.parse(d) : null; },
  saveReservation(d) { localStorage.setItem('hotel_reservation', JSON.stringify(d)); },
  getReservation() { const d = localStorage.getItem('hotel_reservation'); return d ? JSON.parse(d) : null; },
  saveVerif(d) { localStorage.setItem('hotel_verif', JSON.stringify(d)); },
  getVerif() { const d = localStorage.getItem('hotel_verif'); return d ? JSON.parse(d) : null; },
  clearAll() { ['hotel_search', 'hotel_room', 'hotel_guests', 'hotel_reservation', 'hotel_verif'].forEach(k => localStorage.removeItem(k)); },
};

// ── Utilidades ──
function calculateNights(ci, co) { return Math.max(1, Math.ceil((new Date(co) - new Date(ci)) / 86400000)); }

function formatDate(s) {
  if (!s) return '';
  return new Date(s + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function formatPrice(p) { return `S/ ${Number(p).toLocaleString('es-PE', { minimumFractionDigits: 0 })}`; }

function generateReservationCode() { return `RES-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`; }

function generateVerifCode() { return String(Math.floor(100000 + Math.random() * 900000)); }

function showSpinner(text = 'Cargando...') {
  let s = document.getElementById('globalSpinner');
  if (!s) {
    s = document.createElement('div');
    s.id = 'globalSpinner';
    s.className = 'spinner-overlay';
    s.innerHTML = `<div class="hotel-spinner"></div><div class="spinner-text">${text}</div>`;
    document.body.appendChild(s);
  }
  s.querySelector('.spinner-text').textContent = text;
  s.classList.add('active');
}

function hideSpinner() { document.getElementById('globalSpinner')?.classList.remove('active'); }

function initNavbarScroll() {
  const nb = document.querySelector('.navbar-custom');
  if (!nb) return;
  window.addEventListener('scroll', () => nb.classList.toggle('scrolled', window.scrollY > 50));
}

function initDateInputs() {
  const today = new Date().toISOString().split('T')[0];
  const ci = document.getElementById('checkIn');
  const co = document.getElementById('checkOut');
  if (ci) {
    ci.min = today;
    ci.addEventListener('change', function() {
      if (co) {
        const nd = new Date(this.value);
        nd.setDate(nd.getDate() + 1);
        co.min = nd.toISOString().split('T')[0];
        if (co.value && co.value <= this.value) co.value = '';
      }
    });
  }
  if (co) { const t = new Date(); t.setDate(t.getDate() + 1); co.min = t.toISOString().split('T')[0]; }
}

// ── INDEX ──
function initSearchForm() {
  const form = document.getElementById('searchForm');
  if (!form) return;
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    form.querySelectorAll('.booking-field').forEach(f => f.classList.remove('error'));
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const adults = parseInt(document.getElementById('adults').value);
    const children = parseInt(document.getElementById('children').value);
    const captcha = document.getElementById('captcha').checked;
    let err = false;
    if (!checkIn) { document.getElementById('checkIn').closest('.booking-field').classList.add('error'); err = true; }
    if (!checkOut) { document.getElementById('checkOut').closest('.booking-field').classList.add('error'); err = true; }
    if (checkIn && checkOut && checkOut <= checkIn) { document.getElementById('checkOut').closest('.booking-field').classList.add('error'); err = true; }
    if (isNaN(adults) || adults < 1) { document.getElementById('adults').closest('.booking-field').classList.add('error'); err = true; }
    if (!captcha) { alert('Por favor confirma que no eres un robot.'); err = true; }
    if (err) return;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Buscando...';
    Storage.saveSearch({ checkIn, checkOut, adults, children, nights: calculateNights(checkIn, checkOut) });
    setTimeout(() => { showSpinner('Buscando las mejores habitaciones...'); setTimeout(() => { window.location.href = 'rooms.html'; }, 1200); }, 800);
  });

  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('change', () => el.closest('.booking-field')?.classList.remove('error'));
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    setTimeout(() => {
      const a = document.createElement('div');
      a.className = 'alert alert-success mt-3';
      a.innerHTML = '<i class="fas fa-check-circle me-2"></i><strong>¡Enviado!</strong> Nos pondremos en contacto pronto.';
      form.appendChild(a);
      form.reset();
      btn.disabled = false;
      btn.innerHTML = orig;
      setTimeout(() => a.remove(), 5000);
    }, 1000);
  });
}

function initGallery() {
  const img = document.getElementById('lightboxImage');
  if (!img) return;
  document.querySelectorAll('.gallery-item').forEach(item =>
    item.addEventListener('click', () => { img.src = item.querySelector('img').src; })
  );
}

// ── ROOMS ──
function initRoomsPage() {
  if (!document.getElementById('roomsList')) return;
  const search = Storage.getSearch();
  if (!search) { alert('Realiza una búsqueda primero.'); window.location.href = 'index.html'; return; }
  displaySearchSummary(search);
  setTimeout(() => { hideSpinner(); renderRooms(search); }, 500);
  initRoomFilters(search);
  document.getElementById('editSearchBtn')?.addEventListener('click', () => window.location.href = 'index.html');
}

function displaySearchSummary(search) {
  const el = document.getElementById('searchSummary');
  if (!el) return;
  el.innerHTML = `
    <div class="search-summary-item"><i class="fas fa-calendar-check"></i><div><div class="label">Check-in</div><div class="value">${formatDate(search.checkIn)}</div></div></div>
    <div class="search-summary-item"><i class="fas fa-calendar-xmark"></i><div><div class="label">Check-out</div><div class="value">${formatDate(search.checkOut)}</div></div></div>
    <div class="search-summary-item"><i class="fas fa-moon"></i><div><div class="label">Noches</div><div class="value">${search.nights}</div></div></div>
    <div class="search-summary-item"><i class="fas fa-users"></i><div><div class="label">Huéspedes</div><div class="value">${search.adults} adulto${search.adults !== 1 ? 's' : ''}${search.children > 0 ? `, ${search.children} niño${search.children !== 1 ? 's' : ''}` : ''}
    </div></div></div>`;
}

function getAvailableRoomTypes(adults) {
  if (adults === 1) return ['simple'];
  if (adults === 2) return ['doble', 'matrimonial'];
  if (adults === 3) return ['triple'];
  return ['cuadruple'];
}

function filterRooms(search, typeFilter = 'all', maxPrice = null) {
  const types = getAvailableRoomTypes(search.adults);
  return ROOMS_DATA.filter(r => {
    if (!types.includes(r.type)) return false;
    if (r.capacity < search.adults) return false;
    if (typeFilter !== 'all' && r.type !== typeFilter) return false;
    if (maxPrice !== null && r.pricePerNight > maxPrice) return false;
    if (r.estado !== 'libre') return false;
    return true;
  });
}

function renderRooms(search, typeFilter = 'all', maxPrice = null) {
  const container = document.getElementById('roomsList');
  if (!container) return;
  const rooms = filterRooms(search, typeFilter, maxPrice);

  if (!rooms.length) {
    container.innerHTML = `<div class="no-rooms"><i class="fas fa-bed"></i><h3>Sin habitaciones disponibles</h3><p class="text-muted mb-4">Prueba modificando los filtros o fechas.</p><a href="index.html" class="btn-primary-custom"><i class="fas fa-arrow-left"></i> Editar búsqueda</a></div>`;
    return;
  }

  container.innerHTML = rooms.map((room, idx) => {
    // Filtrar extras que NO estén ya incluidos en la habitación
    const availableExtras = EXTRAS_DATA.filter(ex => !room.amenities.includes(ex.label));
    const extrasHtml = availableExtras.length ? `
      <div class="extras-section">
        <div class="extras-toggle" onclick="toggleExtras('${room.id}')">
          <span><i class="fas fa-plus-circle me-2 text-primary-custom"></i><strong>Agregar servicios extra</strong></span>
          <i class="fas fa-chevron-down extras-chevron" id="chev-${room.id}"></i>
        </div>
        <div class="extras-grid" id="extras-${room.id}" style="display:none">
          ${availableExtras.map(ex => `
            <label class="extra-chip" id="chip-${room.id}-${ex.id}">
              <input type="checkbox" class="extra-check"
                data-room-id="${room.id}"
                data-extra-id="${ex.id}"
                data-price="${ex.pricePerNight}"
                onchange="updateExtrasTotal('${room.id}')">
              <span class="extra-chip-icon">${ex.icon}</span>
              <span class="extra-chip-info">
                <span class="extra-chip-name">${ex.label}</span>
                <span class="extra-chip-price">+ ${formatPrice(ex.pricePerNight)}/noche</span>
              </span>
            </label>`).join('')}
        </div>
      </div>` : '';

    return `
    <div class="room-card fade-in fade-in-delay-${Math.min(idx + 1, 4)}">
      <div class="room-card-grid">
        <div class="room-carousel">
          <div class="room-badge">${room.typeLabel} · ${room.number}</div>
          <div id="carousel-${room.id}" class="carousel slide h-100" data-bs-ride="carousel">
            <div class="carousel-inner h-100">
              ${room.images.map((img, i) => `<div class="carousel-item ${i === 0 ? 'active' : ''} h-100"><img src="${img}" alt="${room.name}" loading="lazy"></div>`).join('')}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${room.id}" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
            <button class="carousel-control-next" type="button" data-bs-target="#carousel-${room.id}" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
          </div>
        </div>
        <div class="room-card-body">
          <div>
            <span class="room-type">${room.typeLabel}</span>
            <h3 class="room-title">${room.name}</h3>
            <div class="room-features">
              <span><i class="fas fa-user-friends"></i> Hasta ${room.capacity} persona${room.capacity !== 1 ? 's' : ''}</span>
              <span><i class="fas fa-bed"></i> ${room.beds}</span>
              <span><i class="fas fa-expand"></i> ${room.size} m²</span>
            </div>
            <p class="room-description">${room.description}</p>
            <div class="room-amenities-list">
              ${room.amenities.map(a => `<span class="amenity-tag"><i class="fas fa-check"></i> ${a}</span>`).join('')}
            </div>
            ${extrasHtml}
          </div>
          <div class="room-footer">
            <div class="room-price">
              <span class="price" id="price-${room.id}">${formatPrice(room.pricePerNight)}</span>
              <span class="period">por noche</span>
              <span class="extras-price-note" id="extras-note-${room.id}" style="display:none;font-size:11px;color:var(--color-primary);display:none"></span>
            </div>
            <button class="btn-primary-custom select-room-btn" data-room-id="${room.id}" data-room-number="${room.number}">
              Seleccionar <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  document.querySelectorAll('.select-room-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const room = ROOMS_DATA.find(r => r.id === this.dataset.roomId);
      if (room) {
        // Recoger extras seleccionados para esta habitación
        const selectedExtras = Array.from(
          document.querySelectorAll(`.extra-check[data-room-id="${room.id}"]:checked`)
        ).map(cb => {
          const ex = EXTRAS_DATA.find(e => e.id === cb.dataset.extraId);
          return ex ? { id: ex.id, label: ex.label, icon: ex.icon, pricePerNight: ex.pricePerNight } : null;
        }).filter(Boolean);

        // Guardar habitación junto con extras elegidos
        Storage.saveRoom({ ...room, selectedExtras });
        showSpinner('Preparando tu habitación...');
        setTimeout(() => { window.location.href = 'guests.html'; }, 800);
      }
    });
  });
}

// ── Abrir/cerrar panel de extras ─────────────────────────────
function toggleExtras(roomId) {
  const grid = document.getElementById(`extras-${roomId}`);
  const chev = document.getElementById(`chev-${roomId}`);
  if (!grid) return;
  const open = grid.style.display === 'none' || grid.style.display === '';
  grid.style.display = open ? 'grid' : 'none';
  if (chev) chev.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
}

// ── Recalcular precio con extras ─────────────────────────────
function updateExtrasTotal(roomId) {
  const room = ROOMS_DATA.find(r => r.id === roomId);
  if (!room) return;
  const extrasTotal = Array.from(
    document.querySelectorAll(`.extra-check[data-room-id="${roomId}"]:checked`)
  ).reduce((sum, cb) => sum + Number(cb.dataset.price), 0);

  const priceEl = document.getElementById(`price-${roomId}`);
  const noteEl  = document.getElementById(`extras-note-${roomId}`);
  if (priceEl) priceEl.textContent = formatPrice(room.pricePerNight + extrasTotal);
  if (noteEl) {
    if (extrasTotal > 0) {
      noteEl.textContent = `base ${formatPrice(room.pricePerNight)} + ${formatPrice(extrasTotal)} extras`;
      noteEl.style.display = 'block';
    } else {
      noteEl.style.display = 'none';
    }
  }
  // Actualizar chip visual
  document.querySelectorAll(`.extra-check[data-room-id="${roomId}"]`).forEach(cb => {
    const chip = document.getElementById(`chip-${roomId}-${cb.dataset.extraId}`);
    if (chip) chip.classList.toggle('selected', cb.checked);
  });
}

function initRoomFilters(search) {
  const typeFilter = document.getElementById('typeFilter');
  const priceRange = document.getElementById('priceRange');
  const priceDisplay = document.getElementById('priceDisplay');
  const applyFilters = () => renderRooms(search, typeFilter?.value || 'all', priceRange ? parseInt(priceRange.value) : null);
  if (typeFilter) {
    const types = getAvailableRoomTypes(search.adults);
    const labels = { simple: 'Simple', doble: 'Doble', matrimonial: 'Matrimonial', triple: 'Triple', cuadruple: 'Cuádruple' };
    typeFilter.innerHTML = '<option value="all">Todos los tipos</option>' + types.map(t => `<option value="${t}">${labels[t]}</option>`).join('');
    typeFilter.addEventListener('change', applyFilters);
  }
  if (priceRange && priceDisplay) {
    priceDisplay.textContent = formatPrice(priceRange.value);
    priceRange.addEventListener('input', function() { priceDisplay.textContent = formatPrice(this.value); applyFilters(); });
  }
}

// ── GUESTS ──
function initGuestsPage() {
  const form = document.getElementById('guestsForm');
  if (!form) return;
  const search = Storage.getSearch();
  const room = Storage.getRoom();
  if (!search || !room) { alert('Datos incompletos. Vuelve al inicio.'); window.location.href = 'index.html'; return; }
  displayBookingSummary(search, room);
  generateGuestForms(search.adults, search.children);

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    form.querySelectorAll('.form-floating-custom').forEach(f => f.classList.remove('error'));
    const guests = [];
    let hasError = false;

    form.querySelectorAll('.guest-card').forEach(card => {
      const getV = n => card.querySelector(`[name="${n}"]`)?.value.trim() || '';
      const markErr = n => { card.querySelector(`[name="${n}"]`)?.closest('.form-floating-custom')?.classList.add('error'); hasError = true; };
      ['firstName', 'lastName', 'documentType', 'document', 'gender', 'age', 'nationality', 'email', 'countryCode', 'phone'].forEach(f => { if (!getV(f)) markErr(f); });
      const email = getV('email');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { card.querySelector('[name="email"]')?.closest('.form-floating-custom')?.classList.add('error'); hasError = true; }
      guests.push({
        type: card.dataset.guestType, index: card.dataset.guestIndex,
        firstName: getV('firstName'), lastName: getV('lastName'),
        documentType: getV('documentType'), document: getV('document'),
        gender: getV('gender'), age: getV('age'),
        nationality: getV('nationality'),
        email: getV('email'),
        countryCode: getV('countryCode'), phone: getV('phone'),
        specialRequest: getV('specialRequest')
      });
    });

    if (hasError) { form.querySelector('.form-floating-custom.error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    Storage.saveGuests(guests);
    showVerificationPanel(guests[0].email, guests[0].countryCode + guests[0].phone);
  });

  form.addEventListener('input', e => { if (e.target.matches('input,select')) e.target.closest('.form-floating-custom')?.classList.remove('error'); });
}

// ── Verificación ──
function showVerificationPanel(email, phone) {
  document.getElementById('guestsForm').style.display = 'none';
  document.getElementById('bookingSummary').style.display = 'none';

  let panel = document.getElementById('verificationPanel');
  if (!panel) { panel = document.createElement('div'); panel.id = 'verificationPanel'; document.querySelector('.section-padding .container').appendChild(panel); }

  panel.innerHTML = `
    <div class="verification-wrapper">
      <div class="verification-card">
        <div class="verification-icon"><i class="fas fa-shield-halved"></i></div>
        <h3>Verificación de seguridad</h3>
        <p class="text-muted mb-4">Para proteger tu reserva necesitamos confirmar tu identidad. Elige cómo recibir tu código de 6 dígitos:</p>
        <div class="verify-options">
          <label class="verify-option">
            <input type="radio" name="verifyMethod" value="email" checked>
            <div class="verify-option-body">
              <i class="fas fa-envelope"></i>
              <div><strong>Por correo electrónico</strong><span>${maskEmail(email)}</span></div>
            </div>
          </label>
          <label class="verify-option">
            <input type="radio" name="verifyMethod" value="sms">
            <div class="verify-option-body">
              <i class="fas fa-mobile-screen-button"></i>
              <div><strong>Por SMS</strong><span>${maskPhone(phone)}</span></div>
            </div>
          </label>
        </div>
        <button class="btn-primary-custom w-100 mt-3" id="sendCodeBtn" onclick="sendVerificationCode('${email}','${phone}')">
          <i class="fas fa-paper-plane"></i> Enviar código
        </button>
        <div id="codeInputSection" style="display:none;margin-top:2rem;">
          <p class="text-muted small mb-2" id="codeHelperText"></p>
          <div class="code-input-row">
            ${[0, 1, 2, 3, 4, 5].map(i => `<input type="text" class="code-digit" id="digit-${i}" maxlength="1" inputmode="numeric" pattern="[0-9]">`).join('')}
          </div>
          <div id="verifyError" class="verify-error" style="display:none"><i class="fas fa-circle-exclamation"></i> Código incorrecto. Inténtalo de nuevo.</div>
          <button class="btn-primary-custom w-100 mt-3" onclick="submitVerificationCode()">
            <i class="fas fa-check-circle"></i> Confirmar código
          </button>
          <div class="resend-row">
            <span>¿No recibiste el código?</span>
            <button class="btn-link-custom" id="resendBtn" onclick="resendCode('${email}','${phone}')">Reenviar</button>
          </div>
        </div>
        <button class="btn-back-link mt-3" onclick="backToForm()"><i class="fas fa-arrow-left"></i> Volver a editar datos</button>
      </div>
    </div>`;

  setupCodeInputs();
}

function maskEmail(e) {
  if (!e || !e.includes('@')) return e;
  const [u, d] = e.split('@');
  return u.substring(0, 2) + '***@' + d;
}

function maskPhone(p) {
  if (!p) return p;
  return p.slice(0, p.length - 4).replace(/\d/g, '*') + p.slice(-4);
}

function setupCodeInputs() {
  const digits = document.querySelectorAll('.code-digit');
  digits.forEach((inp, i) => {
    inp.addEventListener('input', function() {
      this.value = this.value.replace(/\D/g, '').slice(-1);
      if (this.value && i < digits.length - 1) digits[i + 1].focus();
    });
    inp.addEventListener('keydown', function(e) { if (e.key === 'Backspace' && !this.value && i > 0) digits[i - 1].focus(); });
    inp.addEventListener('paste', function(e) {
      e.preventDefault();
      const paste = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
      paste.split('').forEach((c, j) => { if (digits[j]) digits[j].value = c; });
      digits[Math.min(paste.length, 5)]?.focus();
    });
  });
}

let _currentCode = '', _currentMethod = 'email';

function sendVerificationCode(email, phone) {
  _currentMethod = document.querySelector('input[name="verifyMethod"]:checked')?.value || 'email';
  _currentCode = generateVerifCode();
  Storage.saveVerif({ code: _currentCode, method: _currentMethod, ts: Date.now() });

  const btn = document.getElementById('sendCodeBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

  setTimeout(() => {
    const section = document.getElementById('codeInputSection');
    const helper = document.getElementById('codeHelperText');
    if (_currentMethod === 'email') {
      helper.innerHTML = `<i class="fas fa-envelope me-1"></i> Código enviado a <strong>${maskEmail(email)}</strong>. Revisa tu bandeja de entrada o spam.`;
    } else {
      helper.innerHTML = `<i class="fas fa-mobile-screen-button me-1"></i> Código enviado por SMS a <strong>${maskPhone(phone)}</strong>.`;
    }
    section.style.display = 'block';
    btn.innerHTML = '<i class="fas fa-check"></i> Código enviado';
    console.log(`%c[DEMO] Código de verificación: ${_currentCode}`, 'background:#c2410c;color:white;padding:4px 10px;border-radius:4px;font-weight:bold;font-size:14px;');
    document.getElementById('digit-0')?.focus();
  }, 1500);
}

function resendCode(email, phone) {
  const btn = document.getElementById('resendBtn');
  if (btn) btn.disabled = true;
  sendVerificationCode(email, phone);
  setTimeout(() => { if (document.getElementById('resendBtn')) document.getElementById('resendBtn').disabled = false; }, 30000);
}

function submitVerificationCode() {
  const entered = Array.from(document.querySelectorAll('.code-digit')).map(d => d.value).join('');
  const saved = Storage.getVerif();
  if (!saved || entered !== saved.code) {
    document.getElementById('verifyError').style.display = 'flex';
    document.querySelectorAll('.code-digit').forEach(d => d.classList.add('error'));
    return;
  }
  document.getElementById('verifyError').style.display = 'none';
  showSpinner('Confirmando tu reserva...');

  const search = Storage.getSearch();
  const room   = Storage.getRoom();
  const guests = Storage.getGuests();

  // ── Escribir la reserva en pacha_reservas para que el admin la vea ──
  if (search && room && guests && guests.length) {
    try {
      const existing = JSON.parse(localStorage.getItem('pacha_reservas') || '[]');
      const maxId = existing.length ? Math.max(...existing.map(r => r.id || 0)) : 0;
      const main  = guests[0];
      const acompanantes = guests.slice(1).map(g => ({
        nombre:     `${g.firstName} ${g.lastName}`,
        dni:        g.document || '',
        parentesco: '',
        edad:       g.age ? `${g.age} años` : '',
        telefono:   `${g.countryCode || ''} ${g.phone || ''}`.trim()
      }));

      const nuevaReserva = {
        id:           maxId + 1,
        nombre:       main.firstName,
        apellido:     main.lastName,
        dni:          main.document || '',
        email:        main.email    || '',
        telefono:     `${main.countryCode || ''} ${main.phone || ''}`.trim(),
        edad:         main.age ? `${main.age} años` : '',
        sexo:         main.gender   || '',
        hab:          room.number,
        checkin:      new Date(search.checkIn  + 'T00:00:00').toLocaleDateString('es-ES', { day:'2-digit', month:'short', year:'numeric' }),
        checkout:     new Date(search.checkOut + 'T00:00:00').toLocaleDateString('es-ES', { day:'2-digit', month:'short', year:'numeric' }),
        estado:       'pendiente',   // el admin la confirmará
        pago:         'PENDIENTE',
        origen:       'web',         // indica que vino del sistema público
        extras:       room.selectedExtras || [],
        acompanantes
      };

      existing.push(nuevaReserva);
      localStorage.setItem('pacha_reservas', JSON.stringify(existing));
      // Señal para que el admin se entere si tiene la pestaña abierta
      localStorage.setItem('pacha_nueva_reserva', JSON.stringify({ id: nuevaReserva.id, ts: Date.now() }));
    } catch(e) {
      console.warn('No se pudo sincronizar la reserva con el admin:', e);
    }
  }

  // Marcar habitación como pendiente en el admin (el admin la confirmará luego)
  if (room && room.number) {
    actualizarEstadoHabitacionEnAdmin(room.number, 'pendiente');
  }

  setTimeout(() => { window.location.href = 'confirmation.html'; }, 1500);
}

function actualizarEstadoHabitacionEnAdmin(numeroHabitacion, nuevoEstado) {
  const stored = localStorage.getItem('pacha_rooms_data');
  if (stored) {
    const rooms = JSON.parse(stored);
    const roomIndex = rooms.findIndex(r => r.number === numeroHabitacion);
    if (roomIndex !== -1) {
      rooms[roomIndex].estado = nuevoEstado;
      localStorage.setItem('pacha_rooms_data', JSON.stringify(rooms));
      console.log(`📝 Actualizada habitación ${numeroHabitacion} a estado: ${nuevoEstado}`);
      
      localStorage.setItem('pacha_booking_update', JSON.stringify({
        roomNumber: numeroHabitacion,
        status: nuevoEstado,
        timestamp: Date.now()
      }));
    }
  }
  ROOMS_DATA = cargarHabitacionesDesdeAdmin();
}

function backToForm() {
  document.getElementById('verificationPanel').style.display = 'none';
  document.getElementById('guestsForm').style.display = 'block';
  document.getElementById('bookingSummary').style.display = 'block';
}

function generateGuestForms(adults, children) {
  const container = document.getElementById('guestsContainer');
  if (!container) return;
  let html = '';
  for (let i = 0; i < adults; i++) html += generateGuestCard('adult', i, `Adulto ${i + 1}${i === 0 ? ' (Responsable)' : ''}`);
  for (let i = 0; i < children; i++) html += generateGuestCard('child', i, `Niño ${i + 1}`);
  container.innerHTML = html;
}

function generateGuestCard(type, index, title) {
  const icon = type === 'adult' ? 'fa-user' : 'fa-child';
  const typeLabel = type === 'adult' ? 'Adulto' : 'Menor de edad';
  const isMain = type === 'adult' && index === 0;
  const countryOptions = COUNTRY_CODES.map(c => `<option value="${c.code}" ${c.code === '+51' ? 'selected' : ''}>${c.flag} ${c.name} (${c.code})</option>`).join('');
  const minAge = type === 'child' ? '0' : '18';

  // Opciones de nacionalidad (países más comunes + opción libre)
  const nationalities = ['Peruana','Boliviana','Chilena','Argentina','Brasileña','Colombiana','Ecuatoriana','Venezolana','Paraguaya','Uruguaya','Estadounidense','Española','Mexicana','Otra'];
  const nationalityOptions = nationalities.map(n => `<option value="${n}">${n}</option>`).join('');

  return `
    <div class="guest-card fade-in" data-guest-type="${type}" data-guest-index="${index}">
      <div class="guest-card-header">
        <div class="guest-avatar"><i class="fas ${icon}"></i></div>
        <div><h4>${title}</h4><span class="guest-type">${typeLabel}</span></div>
      </div>
      <div class="row g-3">
        <div class="col-md-6">
          <div class="form-floating-custom"><label>Nombre *</label>
          <input type="text" name="firstName" placeholder="Ej: María" required>
          <div class="error-message">Campo requerido</div></div>
        </div>
        <div class="col-md-6">
          <div class="form-floating-custom"><label>Apellido *</label>
          <input type="text" name="lastName" placeholder="Ej: García" required>
          <div class="error-message">Campo requerido</div></div>
        </div>

        <div class="col-md-4">
          <div class="form-floating-custom"><label>Tipo de documento *</label>
          <select name="documentType" required>
            <option value="">Seleccionar...</option>
            <option value="DNI" selected>DNI</option>
            <option value="Pasaporte">Pasaporte</option>
            <option value="Carnet de extranjería">Carnet extranjería</option>
            <option value="Otro">Otro</option>
          </select>
          <div class="error-message">Campo requerido</div></div>
        </div>
        <div class="col-md-5">
          <div class="form-floating-custom"><label>Número de documento *</label>
          <input type="text" name="document" placeholder="Ej: 12345678" required>
          <div class="error-message">Campo requerido</div></div>
        </div>
        <div class="col-md-3">
          <div class="form-floating-custom"><label>Edad *</label>
          <input type="number" name="age" placeholder="30" min="${minAge}" max="120" required>
          <div class="error-message">Requerido</div></div>
        </div>

        <div class="col-md-4">
          <div class="form-floating-custom"><label>Sexo *</label>
          <select name="gender" required>
            <option value="">Seleccionar...</option>
            <option>Masculino</option><option>Femenino</option>
            <option>Otro</option><option>Prefiero no decir</option>
          </select>
          <div class="error-message">Campo requerido</div></div>
        </div>
        <div class="col-md-8">
          <div class="form-floating-custom"><label>Nacionalidad *</label>
          <select name="nationality" required>
            <option value="">Seleccionar...</option>
            ${nationalityOptions}
          </select>
          <div class="error-message">Campo requerido</div></div>
        </div>

        ${isMain ? `
        <div class="col-12">
          <div class="form-floating-custom">
            <label>Correo electrónico * <small style="font-size:11px;color:#8B7865;">(recibirás el código de verificación aquí)</small></label>
            <input type="email" name="email" placeholder="correo@ejemplo.com" required>
            <div class="error-message">Ingresa un correo válido</div>
          </div>
        </div>
        <div class="col-md-5">
          <div class="form-floating-custom"><label>País *</label>
          <select name="countryCode" required>${countryOptions}</select>
          <div class="error-message">Requerido</div></div>
        </div>
        <div class="col-md-7">
          <div class="form-floating-custom">
            <label>Teléfono / Celular * <small style="font-size:11px;color:#8B7865;">(sin código de país)</small></label>
            <input type="tel" name="phone" placeholder="Ej: 987654321" required>
            <div class="error-message">Campo requerido</div>
          </div>
        </div>
        ` : `
        <div class="col-md-5">
          <div class="form-floating-custom"><label>País *</label>
          <select name="countryCode" required>${countryOptions}</select>
          <div class="error-message">Requerido</div></div>
        </div>
        <div class="col-md-7">
          <div class="form-floating-custom"><label>Teléfono *</label>
          <input type="tel" name="phone" placeholder="Ej: 987654321" required>
          <div class="error-message">Campo requerido</div></div>
        </div>
        <div class="col-12">
          <div class="form-floating-custom"><label>Correo electrónico *</label>
          <input type="email" name="email" placeholder="correo@ejemplo.com" required>
          <div class="error-message">Ingresa un correo válido</div></div>
        </div>
        `}

        <div class="col-12">
          <div class="form-floating-custom">
            <label>Petición especial <small style="font-size:11px;color:#8B7865;">(opcional — cama adicional, piso alto, alergias, etc.)</small></label>
            <textarea name="specialRequest" placeholder="Ej: Prefiero habitación en piso alto, sin alfombra por alergias..." rows="2" style="resize:vertical;min-height:60px"></textarea>
          </div>
        </div>

      </div>
    </div>`;
}

function displayBookingSummary(search, room) {
  const c = document.getElementById('bookingSummary');
  if (!c) return;
  const extrasPerNight = (room.selectedExtras || []).reduce((s, e) => s + e.pricePerNight, 0);
  const pricePerNight  = room.pricePerNight + extrasPerNight;
  const subtotal = pricePerNight * search.nights;
  const taxes    = Math.round(subtotal * 0.18);
  const total    = subtotal + taxes;

  const extrasHtml = room.selectedExtras?.length ? `
    <div style="margin: 8px 0 4px; font-size: 12px; color: var(--color-text-light);">
      <strong style="font-size: 11px; text-transform: uppercase; letter-spacing: .04em;">Extras incluidos:</strong>
      ${room.selectedExtras.map(e => `<div style="display:flex;justify-content:space-between;margin-top:4px">
        <span>${e.icon} ${e.label}</span><span>+ ${formatPrice(e.pricePerNight)}/noche</span></div>`).join('')}
    </div>` : '';

  c.innerHTML = `
    <h4><i class="fas fa-receipt me-2 text-primary-custom"></i>Tu reserva</h4>
    <img src="${room.images[0]}" alt="${room.name}" class="img-fluid rounded mb-3" style="height:150px;width:100%;object-fit:cover;">
    <h5 class="mb-1" style="font-family:var(--font-display);color:var(--color-secondary-dark);">${room.name}</h5>
    <p class="small text-muted mb-3">${room.typeLabel} · ${room.beds} · Hab. ${room.number}</p>
    <div class="summary-row"><span>Check-in</span><strong>${formatDate(search.checkIn)}</strong></div>
    <div class="summary-row"><span>Check-out</span><strong>${formatDate(search.checkOut)}</strong></div>
    <div class="summary-row"><span>Noches</span><strong>${search.nights}</strong></div>
    <div class="summary-row"><span>Huéspedes</span><strong>${search.adults} adulto${search.adults !== 1 ? 's' : ''}${search.children > 0 ? `, ${search.children} niño${search.children !== 1 ? 's' : ''}` : ''}</strong></div>
    <hr style="border-color:var(--color-border);">
    <div class="summary-row"><span>Habitación / noche</span><strong>${formatPrice(room.pricePerNight)}</strong></div>
    ${extrasHtml}
    ${extrasPerNight > 0 ? `<div class="summary-row"><span>Extras / noche</span><strong style="color:var(--color-primary)">+ ${formatPrice(extrasPerNight)}</strong></div>` : ''}
    <div class="summary-row"><span>Subtotal (${search.nights} noches)</span><strong>${formatPrice(subtotal)}</strong></div>
    <div class="summary-row"><span>Impuestos (18%)</span><strong>${formatPrice(taxes)}</strong></div>
    <div class="summary-total"><span class="label">Total</span><span class="amount">${formatPrice(total)}</span></div>`;
}

// ── CONFIRMATION ──
function initConfirmationPage() {
  const container = document.getElementById('confirmationContent');
  if (!container) return;
  const search = Storage.getSearch();
  const room = Storage.getRoom();
  const guests = Storage.getGuests();
  if (!search || !room || !guests) { alert('Datos incompletos.'); window.location.href = 'index.html'; return; }
  let res = Storage.getReservation();
  if (!res) { res = { code: generateReservationCode(), createdAt: new Date().toISOString() }; Storage.saveReservation(res); }
  const codeEl = document.getElementById('reservationCode');
  if (codeEl) codeEl.textContent = res.code;
  const subtotal = room.pricePerNight * search.nights, taxes = Math.round(subtotal * 0.18), total = subtotal + taxes;
  renderConfirmationDetails(search, room, guests, { subtotal, taxes, total });
  setupConfirmationButtons(search, room, guests, res, { subtotal, taxes, total });
}

function renderConfirmationDetails(search, room, guests, prices) {
  const c = document.getElementById('confirmationContent');
  if (!c) return;
  const rows = (arr) => arr.map(([l, v]) => `<div class="detail-row"><span class="detail-label">${l}</span><span class="detail-value">${v}</span></div>`).join('');

  const extrasPerNight = (room.selectedExtras || []).reduce((s, e) => s + e.pricePerNight, 0);
  const extrasHtml = room.selectedExtras?.length ? `
    <div class="detail-row" style="flex-direction:column;align-items:flex-start;gap:6px">
      <span class="detail-label">Extras incluidos</span>
      ${room.selectedExtras.map(e => `<div style="display:flex;justify-content:space-between;width:100%;font-size:.875rem">
        <span>${e.icon} ${e.label}</span><span style="color:var(--color-primary)">+ ${formatPrice(e.pricePerNight)}/noche</span></div>`).join('')}
    </div>` : '';

  c.innerHTML = `
    <div class="row g-4">
      <div class="col-lg-7">
        <div class="detail-card fade-in">
          <h3><i class="fas fa-calendar-alt"></i>Detalles de la estancia</h3>
          ${rows([['Check-in', formatDate(search.checkIn)], ['Check-out', formatDate(search.checkOut)], ['Noches', search.nights + (search.nights === 1 ? ' noche' : ' noches')], ['Huéspedes', search.adults + ' adulto' + (search.adults !== 1 ? 's' : '') + (search.children > 0 ? ', ' + search.children + ' niño' + (search.children !== 1 ? 's' : '') : '')]])}
        </div>
        <div class="detail-card fade-in fade-in-delay-1">
          <h3><i class="fas fa-bed"></i>Habitación reservada</h3>
          <div class="row g-3 align-items-center mb-3">
            <div class="col-md-5"><img src="${room.images[0]}" alt="${room.name}" class="img-fluid rounded" style="height:140px;width:100%;object-fit:cover;"></div>
            <div class="col-md-7">
              <h5 style="font-family:var(--font-display);color:var(--color-secondary-dark);">${room.name}</h5>
              <p class="text-muted small mb-2">${room.typeLabel} · Habitación ${room.number}</p>
              <p class="small mb-2">${room.beds} · ${room.size} m²</p>
              <div class="room-amenities-list">${room.amenities.map(a => `<span class="amenity-tag"><i class="fas fa-check"></i> ${a}</span>`).join('')}</div>
            </div>
          </div>
          ${rows([['Precio base / noche', formatPrice(room.pricePerNight)]])}
          ${extrasHtml}
          ${extrasPerNight > 0 ? rows([['Precio total / noche', formatPrice(room.pricePerNight + extrasPerNight)]]) : ''}
          ${rows([[`Subtotal (${search.nights} noches)`, formatPrice(prices.subtotal)], ['Impuestos (18%)', formatPrice(prices.taxes)]])}
          <div class="detail-row">
            <span class="detail-label" style="font-size:1rem;color:var(--color-secondary-dark);">Total</span>
            <span class="detail-value" style="font-size:1.5rem;color:var(--color-primary);font-family:var(--font-display);font-weight:700;">${formatPrice(prices.total)}</span>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="detail-card fade-in fade-in-delay-2">
          <h3><i class="fas fa-users"></i>Huéspedes</h3>
          ${guests.map(g => `
            <div class="guest-list-item">
              <i class="fas ${g.type === 'adult' ? 'fa-user' : 'fa-child'}"></i>
              <div class="guest-info">
                <strong>${g.firstName} ${g.lastName}</strong>
                <span>${g.type === 'adult' ? 'Adulto' : 'Menor'} · ${g.documentType || 'DNI'}: ${g.document} · ${g.gender} · ${g.age} años</span>
                ${g.nationality ? `<span><i class="fas fa-flag me-1"></i>${g.nationality}</span>` : ''}
                ${g.email ? `<span><i class="fas fa-envelope me-1"></i>${g.email}</span>` : ''}
                ${g.phone ? `<span><i class="fas fa-phone me-1"></i>${g.countryCode || ''} ${g.phone}</span>` : ''}
                ${g.specialRequest ? `<span style="color:var(--color-primary);font-style:italic"><i class="fas fa-comment-dots me-1"></i>${g.specialRequest}</span>` : ''}
              </div>
            </div>`).join('')}
        </div>
        <div class="detail-card fade-in fade-in-delay-3">
          <h3><i class="fas fa-info-circle"></i>Información importante</h3>
          <ul class="list-unstyled" style="color:var(--color-text-light);font-size:0.925rem;">
            <li class="mb-2"><i class="fas fa-check-circle me-2" style="color:var(--color-success);"></i> Confirmación enviada a tu email</li>
            <li class="mb-2"><i class="fas fa-clock me-2 text-primary-custom"></i> Check-in a partir de las 14:00 hrs</li>
            <li class="mb-2"><i class="fas fa-clock me-2 text-primary-custom"></i> Check-out hasta las 12:00 hrs</li>
            <li class="mb-0"><i class="fas fa-id-card me-2 text-primary-custom"></i> Presentar documento al registrarte</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="action-buttons">
      <button id="downloadPdfBtn" class="btn-primary-custom"><i class="fas fa-file-pdf"></i> Descargar PDF</button>
      <a href="index.html" id="newReservationBtn" class="btn-outline-custom"><i class="fas fa-home"></i> Nueva reserva</a>
    </div>`;
}

function setupConfirmationButtons(search, room, guests, reservation, prices) {
  document.getElementById('downloadPdfBtn')?.addEventListener('click', () => generatePDF(search, room, guests, reservation, prices));
  document.getElementById('newReservationBtn')?.addEventListener('click', () => Storage.clearAll());
}

// ── PDF ──
function generatePDF(search, room, guests, reservation, prices) {
  if (typeof window.jspdf === 'undefined') { alert('Error al cargar el generador de PDF.'); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const C = { primary: [194, 65, 12], secondary: [62, 38, 21], text: [31, 22, 17], light: [139, 120, 101], cream: [250, 247, 242], gold: [255, 180, 120] };

  doc.setFillColor(...C.secondary);
  doc.rect(0, 0, 210, 52, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('PACHA SUITE', 20, 22);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.text('Confirmacion de Reserva', 20, 30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CODIGO DE RESERVA', 190, 20, { align: 'right' });
  doc.setFontSize(15);
  doc.setTextColor(...C.gold);
  doc.text(reservation.code, 190, 30, { align: 'right' });
  doc.setTextColor(200, 200, 200);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generado: ${new Date().toLocaleString('es-ES')}`, 190, 38, { align: 'right' });
  doc.setDrawColor(...C.primary);
  doc.setLineWidth(1.5);
  doc.line(0, 52, 210, 52);

  const secH = (label, y) => {
    doc.setFillColor(...C.cream);
    doc.rect(20, y - 4, 170, 9, 'F');
    doc.setDrawColor(...C.primary);
    doc.setLineWidth(0.3);
    doc.rect(20, y - 4, 170, 9, 'S');
    doc.setTextColor(...C.secondary);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(label, 22, y + 2);
  };
  const row = (label, value, y) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...C.text);
    doc.text(label, 22, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...C.light);
    doc.text(String(value), 80, y);
  };

  let y = 62;
  secH('DETALLES DE LA ESTANCIA', y);
  y += 13;
  row('Check-in:', formatDate(search.checkIn), y); y += 7;
  row('Check-out:', formatDate(search.checkOut), y); y += 7;
  row('Noches:', String(search.nights), y); y += 7;
  row('Huespedes:', `${search.adults} adulto${search.adults !== 1 ? 's' : ''}${search.children > 0 ? ', ' + search.children + ' nino' + (search.children !== 1 ? 's' : '') : ''}`, y);
  y += 12;

  secH('HABITACION RESERVADA', y);
  y += 13;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...C.text);
  doc.text(`${room.name} (Hab. ${room.number})`, 22, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...C.light);
  doc.text(`${room.typeLabel} | ${room.beds} | ${room.size} m2 | Hasta ${room.capacity} personas`, 22, y);
  y += 5;
  doc.text(`Incluye: ${room.amenities.join(', ')}`, 22, y);
  y += 5;

  // Extras seleccionados en PDF
  if (room.selectedExtras?.length) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...C.primary);
    doc.text('Extras adicionales:', 22, y); y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...C.light);
    room.selectedExtras.forEach(e => {
      doc.text(`  ${e.icon || '+'} ${e.label}: + ${formatPrice(e.pricePerNight)}/noche`, 22, y); y += 5;
    });
  }

  y += 4;
  row('Precio base/noche:', formatPrice(room.pricePerNight), y); y += 7;
  row(`Subtotal (${search.nights}n):`, formatPrice(prices.subtotal), y); y += 7;
  row('Impuestos (18%):', formatPrice(prices.taxes), y); y += 9;
  doc.setDrawColor(...C.primary);
  doc.setLineWidth(0.5);
  doc.line(22, y - 2, 188, y - 2);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...C.secondary);
  doc.text('TOTAL:', 22, y + 5);
  doc.setTextColor(...C.primary);
  doc.setFontSize(14);
  doc.text(formatPrice(prices.total), 188, y + 5, { align: 'right' });
  y += 16;

  secH('HUESPEDES', y);
  y += 13;
  guests.forEach((g, i) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...C.text);
    doc.text(`${i + 1}. ${g.firstName} ${g.lastName}`, 22, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...C.light);
    doc.text(`(${g.type === 'adult' ? 'Adulto' : 'Menor'}) | ${g.documentType || 'DNI'}: ${g.document} | ${g.gender} | ${g.age} anos | Nac.: ${g.nationality || '—'}`, 22, y + 5);
    doc.text(`Tel: ${g.countryCode || ''} ${g.phone || ''}    Email: ${g.email || ''}`, 22, y + 10);
    if (g.specialRequest) { doc.setTextColor(...C.primary); doc.text(`Peticion: ${g.specialRequest}`, 22, y + 15); y += 5; }
    y += 17;
  });

  y += 3;
  doc.setFillColor(...C.cream);
  doc.rect(20, y - 3, 170, 28, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C.secondary);
  doc.text('INFORMACION IMPORTANTE', 22, y + 3);
  y += 9;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...C.light);
  doc.text('- Check-in a partir de las 14:00 hrs  |  Check-out hasta las 12:00 hrs', 22, y);
  y += 5;
  doc.text('- Presenta este documento y tu DNI/Pasaporte al momento del registro', 22, y);
  y += 5;
  doc.text('- Contacto: reservas@pachasuite.com  |  (+51) 51-315-0100', 22, y);

  doc.setFillColor(...C.secondary);
  doc.rect(0, 280, 210, 17, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Pacha Suite  ·  Jr. Arequipa 4°, Puno, Peru', 105, 287, { align: 'center' });
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7);
  doc.text('Gracias por elegirnos. Te esperamos con los brazos abiertos.', 105, 292, { align: 'center' });

  doc.save(`Reserva-${reservation.code}.pdf`);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', function() {
  initNavbarScroll();
  initDateInputs();
  initSearchForm();
  initContactForm();
  initGallery();
  initRoomsPage();
  initGuestsPage();
  initConfirmationPage();
  setTimeout(hideSpinner, 100);
});