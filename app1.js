/* ============================================================
   PACHA SUITE · app.js
   Versión con sincronización al sistema público
   ============================================================ */

// ── Datos ────────────────────────────────────────────────────

let habitacionesData = [
  // Simples (×4) — $60/noche
  { num: "101", nombre: "Simple",      tipo: "simple",      estado: "libre",         precio: 60,  internet: true,  buffetAndino: false, cable: true,  banoPrivado: true,  cochera: false },
  { num: "102", nombre: "Simple",      tipo: "simple",      estado: "libre",         precio: 60,  internet: true,  buffetAndino: false, cable: true,  banoPrivado: true,  cochera: false },
  { num: "103", nombre: "Simple",      tipo: "simple",      estado: "ocupada",       precio: 60,  internet: true,  buffetAndino: false, cable: false, banoPrivado: true,  cochera: false },
  { num: "104", nombre: "Simple",      tipo: "simple",      estado: "mantenimiento", precio: 60,  internet: false, buffetAndino: false, cable: false, banoPrivado: true,  cochera: false },
  // Matrimoniales (×4) — $90/noche
  { num: "201", nombre: "Matrimonial", tipo: "matrimonial", estado: "libre",         precio: 90,  internet: true,  buffetAndino: true,  cable: true,  banoPrivado: true,  cochera: false },
  { num: "202", nombre: "Matrimonial", tipo: "matrimonial", estado: "ocupada",       precio: 90,  internet: true,  buffetAndino: true,  cable: true,  banoPrivado: true,  cochera: false },
  { num: "203", nombre: "Matrimonial", tipo: "matrimonial", estado: "libre",         precio: 90,  internet: true,  buffetAndino: false, cable: true,  banoPrivado: true,  cochera: false },
  { num: "204", nombre: "Matrimonial", tipo: "matrimonial", estado: "libre",         precio: 90,  internet: true,  buffetAndino: false, cable: true,  banoPrivado: true,  cochera: false },
  // Doble (×1) — $90/noche
  { num: "205", nombre: "Doble",       tipo: "doble",       estado: "libre",         precio: 90,  internet: true,  buffetAndino: false, cable: true,  banoPrivado: true,  cochera: false },
  // Triple (×1) — $140/noche
  { num: "301", nombre: "Triple",      tipo: "triple",      estado: "libre",         precio: 140, internet: true,  buffetAndino: true,  cable: true,  banoPrivado: true,  cochera: false },
  // Cuádruples (×4) — $160/noche
  { num: "401", nombre: "Cuádruple",   tipo: "cuadruple",   estado: "libre",         precio: 160, internet: true,  buffetAndino: true,  cable: true,  banoPrivado: true,  cochera: true  },
  { num: "402", nombre: "Cuádruple",   tipo: "cuadruple",   estado: "libre",         precio: 160, internet: true,  buffetAndino: true,  cable: true,  banoPrivado: true,  cochera: true  },
  { num: "403", nombre: "Cuádruple",   tipo: "cuadruple",   estado: "ocupada",       precio: 160, internet: true,  buffetAndino: false, cable: true,  banoPrivado: true,  cochera: false },
  { num: "404", nombre: "Cuádruple",   tipo: "cuadruple",   estado: "mantenimiento", precio: 160, internet: false, buffetAndino: false, cable: false, banoPrivado: true,  cochera: false }
];

const AMENIDADES = [
  { key: "internet",     icon: "📶", label: "Internet"        },
  { key: "buffetAndino", icon: "🍽️", label: "Buffet Andino"   },
  { key: "cable",        icon: "📺", label: "Cable / Netflix" },
  { key: "banoPrivado",  icon: "🚿", label: "Baño privado"    },
  { key: "cochera",      icon: "🅿️", label: "Cochera externa" }
];

// Reservas de demostración (solo se usan si no hay nada en localStorage)
const RESERVAS_DEMO = [
  { id: 1, nombre: "María",  apellido: "González", dni: "45678912", email: "maria@email.com",  telefono: "987654321", edad: "28 años", sexo: "Femenino",  hab: "202", checkin: "19 abr 2026", checkout: "22 abr 2026", estado: "confirmada", pago: "COMPLETO",  acompanantes: [{ nombre: "Carlos González", dni: "45678913", parentesco: "Esposo",  edad: "30 años", telefono: "987654322" }] },
  { id: 2, nombre: "Carlos", apellido: "Ruiz",      dni: "12345678", email: "carlos@email.com", telefono: "987123456", edad: "35 años", sexo: "Masculino", hab: "103", checkin: "20 abr 2026", checkout: "22 abr 2026", estado: "pendiente",  pago: "PENDIENTE", acompanantes: [] },
  { id: 3, nombre: "Lucía",  apellido: "Fernández", dni: "87654321", email: "lucia@email.com",  telefono: "987654789", edad: "42 años", sexo: "Femenino",  hab: "403", checkin: "18 abr 2026", checkout: "21 abr 2026", estado: "confirmada", pago: "COMPLETO",  acompanantes: [{ nombre: "Miguel Fernández", dni: "87654322", parentesco: "Hermano", edad: "38 años", telefono: "987654780" }] }
];

// ── Cargar / guardar reservas en localStorage ─────────────────
function cargarReservas() {
  try {
    const stored = localStorage.getItem('pacha_reservas');
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  // Primera vez: guardar las de demo
  localStorage.setItem('pacha_reservas', JSON.stringify(RESERVAS_DEMO));
  return RESERVAS_DEMO;
}
function guardarReservasStorage() {
  localStorage.setItem('pacha_reservas', JSON.stringify(reservas));
}

let reservas = cargarReservas();
let nextId   = reservas.length ? Math.max(...reservas.map(r => r.id)) + 1 : 1;
let reservaAEliminar = null;

// Escuchar cuando el sistema público crea una nueva reserva
window.addEventListener('storage', function(e) {
  if (e.key === 'pacha_nueva_reserva') {
    reservas = cargarReservas();
    nextId   = reservas.length ? Math.max(...reservas.map(r => r.id)) + 1 : 1;
    renderizarTodo();
    // Toast de aviso
    const t = document.createElement('div');
    t.textContent = '🔔 Nueva reserva recibida desde el sistema público';
    t.style.cssText = 'position:fixed;top:20px;right:20px;background:#c8601a;color:white;padding:12px 20px;border-radius:12px;z-index:9999;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,.2)';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  }
  // Escuchar cambio de estado de habitación desde la vista usuario
  if (e.key === 'pacha_booking_update') {
    aplicarBookingUpdate(e.newValue);
  }
});

function aplicarBookingUpdate(rawValue) {
  try {
    const update = JSON.parse(rawValue);
    if (update && update.roomNumber && update.status) {
      const habIndex = habitacionesData.findIndex(h => h.num === update.roomNumber);
      if (habIndex !== -1) {
        habitacionesData[habIndex].estado = update.status;
        renderizarTodo();
        const t = document.createElement('div');
        t.textContent = `🟠 Hab. ${update.roomNumber} → ${update.status} (reserva web)`;
        t.style.cssText = 'position:fixed;top:20px;right:20px;background:#c8922a;color:white;padding:12px 20px;border-radius:12px;z-index:9999;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,.2)';
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 5000);
      }
    }
  } catch(err) {}
}

// Polling de respaldo: detecta cambios aunque el evento storage no dispare
// (misma pestaña, o admin abierto después de la reserva)
let _lastBookingUpdate = localStorage.getItem('pacha_booking_update') || '';
let _lastNuevaReserva  = localStorage.getItem('pacha_nueva_reserva')  || '';
setInterval(() => {
  const currentUpdate = localStorage.getItem('pacha_booking_update') || '';
  const currentReserva = localStorage.getItem('pacha_nueva_reserva') || '';
  if (currentUpdate !== _lastBookingUpdate) {
    _lastBookingUpdate = currentUpdate;
    aplicarBookingUpdate(currentUpdate);
  }
  if (currentReserva !== _lastNuevaReserva) {
    _lastNuevaReserva = currentReserva;
    reservas = cargarReservas();
    nextId   = reservas.length ? Math.max(...reservas.map(r => r.id)) + 1 : 1;
    renderizarTodo();
  }
}, 2000);

// ── Cargar estados de habitaciones desde localStorage (escritos por vista usuario) ──
// Esto preserva los estados "pendiente"/"ocupada" que dejó el sistema público
// sin sobreescribir los datos de amenidades/precio que maneja el admin.
function cargarEstadosDesdeStorage() {
  try {
    const stored = localStorage.getItem('pacha_rooms_data');
    if (!stored) return;
    const publicRooms = JSON.parse(stored);
    publicRooms.forEach(pr => {
      const hab = habitacionesData.find(h => h.num === pr.number);
      if (hab) hab.estado = pr.estado;
    });
    console.log('📥 Estados de habitaciones cargados desde localStorage');
  } catch(e) {
    console.warn('No se pudieron cargar estados desde localStorage:', e);
  }
}

// ============================================================
//  SINCRONIZACIÓN con el sistema público (script.js)
// ============================================================

function getDescriptionByType(tipo) {
  const descriptions = {
    'simple': 'Habitación acogedora y funcional, ideal para viajeros que buscan confort a buen precio.',
    'doble': 'Espacio cómodo para dos personas con dos camas individuales. Perfecta para amigos o compañeros de viaje.',
    'matrimonial': 'Habitación con cama matrimonial, pensada para parejas. Incluye baño privado y WiFi de alta velocidad.',
    'triple': 'Ideal para pequeños grupos o familias de hasta 3 personas.',
    'cuadruple': 'Nuestra habitación más amplia para familias o grupos de hasta 4 personas.'
  };
  return descriptions[tipo] || 'Habitación confortable con todas las comodidades.';
}

function getImagesByType(tipo) {
  const images = {
    'simple': [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2071&auto=format&fit=crop'
    ],
    'doble': [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop'
    ],
    'matrimonial': [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2074&auto=format&fit=crop'
    ],
    'triple': [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605346434674-a440ca4dc4c0?q=80&w=2070&auto=format&fit=crop'
    ],
    'cuadruple': [
      'https://images.unsplash.com/photo-1631049552240-59c37f38802b?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2070&auto=format&fit=crop'
    ]
  };
  return images[tipo] || images['matrimonial'];
}

function sincronizarConSistemaPublico() {
  const roomsForPublic = habitacionesData.map(h => {
    let capacity = 2;
    if (h.tipo === 'simple') capacity = 1;
    else if (h.tipo === 'doble') capacity = 2;
    else if (h.tipo === 'matrimonial') capacity = 2;
    else if (h.tipo === 'triple') capacity = 3;
    else if (h.tipo === 'cuadruple') capacity = 4;
    
    const amenitiesArray = [];
    if (h.internet) amenitiesArray.push('WiFi de alta velocidad');
    if (h.buffetAndino) amenitiesArray.push('Buffet Andino');
    if (h.cable) amenitiesArray.push('Cable / Netflix');
    if (h.banoPrivado) amenitiesArray.push('Baño privado');
    if (h.cochera) amenitiesArray.push('Cochera externa');
    if (amenitiesArray.length === 0) amenitiesArray.push('Baño privado');
    
    return {
      id: `room-${h.num}`,
      number: h.num,
      name: h.nombre,
      type: h.tipo,
      typeLabel: h.tipo === 'simple' ? 'Simple' : 
                 h.tipo === 'doble' ? 'Doble' :
                 h.tipo === 'matrimonial' ? 'Matrimonial' :
                 h.tipo === 'triple' ? 'Triple' : 'Cuádruple',
      capacity: capacity,
      pricePerNight: h.precio,
      size: h.tipo === 'simple' ? 18 : 
            h.tipo === 'doble' ? 22 :
            h.tipo === 'matrimonial' ? 24 :
            h.tipo === 'triple' ? 32 : 42,
      beds: h.tipo === 'simple' ? '1 cama individual' :
            h.tipo === 'doble' ? '2 camas individuales' :
            h.tipo === 'matrimonial' ? '1 cama matrimonial' :
            h.tipo === 'triple' ? '1 cama matrimonial + 1 individual' : '2 camas matrimoniales',
      description: getDescriptionByType(h.tipo),
      amenities: amenitiesArray,
      estado: h.estado,
      images: getImagesByType(h.tipo)
    };
  });
  
  localStorage.setItem('pacha_rooms_data', JSON.stringify(roomsForPublic));
  localStorage.setItem('pacha_last_sync', new Date().toISOString());
  
  // Mostrar notificación
  const toast = document.createElement('div');
  toast.innerHTML = `✅ Sincronizado: ${roomsForPublic.length} habitaciones guardadas`;
  toast.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#2d7a4a;color:white;padding:12px 24px;border-radius:12px;z-index:1000;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,0.2);';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
  
  console.log(`✅ Sincronizado: ${roomsForPublic.length} habitaciones guardadas en localStorage`);
  return roomsForPublic;
}

function actualizarEstadoHabitacion(numeroHabitacion, nuevoEstado) {
  const habIndex = habitacionesData.findIndex(h => h.num === numeroHabitacion);
  if (habIndex !== -1) {
    habitacionesData[habIndex].estado = nuevoEstado;
    sincronizarConSistemaPublico();
    renderizarTodo();
    console.log(`🔄 Habitación ${numeroHabitacion} ahora está ${nuevoEstado}`);
  }
}

// ── Helper badge estado ──
function estadoBadge(e) {
  if (e === 'libre')     return 'badge-confirmed';
  if (e === 'pendiente') return 'badge-partial';
  if (e === 'ocupada')   return 'badge-pending';
  return 'badge-maint';
}

function contarActivos(h) { return AMENIDADES.filter(a => h[a.key]).length; }

// ── Render global ──
function renderizarTodo() {
  renderHabitacionesDashboard();
  renderActividadReciente();
  renderReservasTabla();
  renderHuespedes();
  renderRoomsPage();
  renderAmenidadesPage();
  renderReportes();
  actualizarStats();
  llenarSelectHabitaciones();
}

function llenarSelectHabitaciones() {
  const s = document.getElementById('select_habitacion');
  if (s) s.innerHTML = habitacionesData.filter(h => h.estado === 'libre').map(h => `<option value="${h.num}">${h.num} - ${h.nombre} ($${h.precio})</option>`).join('');
}

// ── Dashboard ──
function renderHabitacionesDashboard() {
  const tbody = document.getElementById('habitaciones-tbody-dash');
  const roomFilter = document.getElementById('dashboardRoomFilter')?.value || 'todas';
  const statFilter = document.getElementById('dashboardStatusFilter')?.value || 'todos';

  let list = habitacionesData;
  if (roomFilter !== 'todas') list = list.filter(h => h.tipo === roomFilter);
  if (statFilter !== 'todos') list = list.filter(h => h.estado === statFilter);

  const total = habitacionesData.length;
  const libres = habitacionesData.filter(h => h.estado === 'libre').length;
  const pendientes = habitacionesData.filter(h => h.estado === 'pendiente').length;
  const ocupadas = habitacionesData.filter(h => h.estado === 'ocupada').length;
  const mant = habitacionesData.filter(h => h.estado === 'mantenimiento').length;

  const summary = document.getElementById('dash-status-summary');
  if (summary) {
    summary.innerHTML = `
      <span class="dash-pill pill-all" onclick="setStatusFilter('todos')" style="cursor:pointer">🏨 Total: <strong>${total}</strong></span>
      <span class="dash-pill pill-libre" onclick="setStatusFilter('libre')" style="cursor:pointer">🟢 Libres: <strong>${libres}</strong></span>
      <span class="dash-pill pill-ocup" onclick="setStatusFilter('pendiente')" style="cursor:pointer" style="background:#fff0d9;color:#8a5a00;border:1px solid #eedd99">🟠 Pendientes: <strong>${pendientes}</strong></span>
      <span class="dash-pill pill-ocup" onclick="setStatusFilter('ocupada')" style="cursor:pointer">🟡 Ocupadas: <strong>${ocupadas}</strong></span>
      <span class="dash-pill pill-mant" onclick="setStatusFilter('mantenimiento')" style="cursor:pointer">🔴 Mant.: <strong>${mant}</strong></span>`;
  }

  tbody.innerHTML = list.length === 0
    ? `<tr><td colspan="10" style="text-align:center;padding:28px;">No hay habitaciones con este filtro</td></tr>`
    : list.map(h => `
    <tr>
      <td><strong>${h.num}</strong><br><span class="td-sub">${h.tipo}</span></td>
      <td>${h.nombre}</td>
      <td><span class="badge ${estadoBadge(h.estado)}">${h.estado}</span></td>
      <td>$${h.precio}</td>
      ${AMENIDADES.map(a => `<td style="text-align:center">${h[a.key] ? '✅' : '❌'}</td>`).join('')}
      <td>
        <button class="btn btn-view btn-sm" onclick="abrirModalEditar('${h.num}')">✎ Editar</button>
        <button class="btn btn-outline btn-sm" onclick="irAServiciosHabitacion('${h.num}')">◈ Servicios</button>
      </td>
    </tr>`).join('');
}

function setStatusFilter(val) {
  const sel = document.getElementById('dashboardStatusFilter');
  if (sel) { sel.value = val; renderHabitacionesDashboard(); }
}

function renderActividadReciente() {
  const tbody = document.getElementById('actividad-reciente-body');
  tbody.innerHTML = reservas.slice(0, 5).map(r => `
    <tr>
      <td><div class="td-name">${r.nombre} ${r.apellido}</div><div class="td-sub">DNI: ${r.dni}</div></td>
      <td>${r.hab} · ${habitacionesData.find(h => h.num === r.hab)?.nombre || ''}</td>
      <td>${r.checkin}</td>
      <td><span class="badge ${r.estado === 'confirmada' ? 'badge-confirmed' : 'badge-pending'}">${r.estado}</span></td>
      <td>${r.pago}</td>
    </tr>`).join('');
}

function actualizarStats() {
  const total = reservas.length;
  const conf = reservas.filter(r => r.estado === 'confirmada').length;
  const ing = reservas.reduce((s, r) => s + (habitacionesData.find(h => h.num === r.hab)?.precio || 0), 0);
  document.getElementById('stat-total').innerText = total;
  document.getElementById('stat-confirmadas').innerText = conf;
  document.getElementById('stat-pendientes').innerText = total - conf;
  document.getElementById('stat-ingresos').innerText = '$' + ing.toLocaleString();
}
function filtrarDashboard() { renderHabitacionesDashboard(); }
function filtrarEstadoDashboard() { renderHabitacionesDashboard(); }

// ── Reservas ──
function renderReservasTabla() {
  const tbody = document.getElementById('reservas-tbody');
  tbody.innerHTML = reservas.map(r => `
    <tr>
      <td><div class="td-name">${r.nombre} ${r.apellido}</div></td>
      <td>${r.dni}</td>
      <td>${r.hab} · ${habitacionesData.find(h => h.num === r.hab)?.nombre || ''}</td>
      <td>${r.checkin}</td><td>${r.checkout || '—'}</td>
      <td><span class="badge ${r.estado === 'confirmada' ? 'badge-confirmed' : 'badge-pending'}">${r.estado}</span></td>
      <td><span class="badge ${r.pago === 'COMPLETO' ? 'badge-complete' : 'badge-pending'}">${r.pago}</span></td>
      <td>${r.acompanantes?.length || 0}</td>
      <td class="td-actions">
        <button class="btn btn-view btn-sm" onclick="verDetalleReserva(${r.id})">ver</button>
        <button class="btn btn-danger btn-sm" onclick="solicitarEliminarReserva(${r.id})">eliminar</button>
      </td>
    </tr>`).join('');
}

// ── Huéspedes ──
function renderHuespedes() {
  const tbody = document.getElementById('huespedes-tbody');
  tbody.innerHTML = reservas.map(r => `
    <tr>
      <td>${r.nombre}</td><td>${r.apellido || '—'}</td><td>${r.dni}</td>
      <td>${r.edad || '—'}</td><td>${r.sexo || '—'}</td>
      <td>${r.telefono || '—'}</td><td>${r.email || '—'}</td>
      <td>${r.acompanantes?.length || 0}</td>
    </tr>`).join('');
}

// ── Habitaciones (gestión operativa) ──
function renderRoomsPage() {
  const container = document.getElementById('roomsContainer');
  if (!container) return;
  container.innerHTML = habitacionesData.map(h => `
    <div class="room-card">
      <div class="room-card-header">
        <div>
          <h3>🛏 ${h.num} · ${h.nombre}</h3>
          <div style="font-size:11px;color:var(--ps-muted);text-transform:uppercase;letter-spacing:.06em;margin-top:2px">${h.tipo}</div>
          <span class="badge ${estadoBadge(h.estado)} badge-lg" style="margin-top:6px;display:inline-block">${h.estado}</span>
        </div>
        <div class="room-price">$ ${h.precio}<span style="font-size:11px;font-weight:400;color:var(--ps-muted)"> /noche</span></div>
      </div>
      <div class="room-stat-row">
        <div class="room-stat"><span class="room-stat-label">Precio / noche</span><span class="room-stat-value">$ ${h.precio}</span></div>
        <div class="room-stat"><span class="room-stat-label">Estado</span><span class="room-stat-value">${h.estado}</span></div>
        <div class="room-stat"><span class="room-stat-label">Servicios activos</span><span class="room-stat-value">${contarActivos(h)} / ${AMENIDADES.length}</span></div>
      </div>
      <div class="room-amenities-preview">
        ${AMENIDADES.map(a => `<span class="amenity-pill ${h[a.key] ? 'pill-active' : 'pill-inactive'}">${a.icon} ${a.label}</span>`).join('')}
      </div>
      <div class="room-card-footer">
        <button class="btn btn-primary btn-sm" onclick="abrirModalEditar('${h.num}')">✎ Editar precio / estado</button>
        <button class="btn btn-outline btn-sm" onclick="irAServiciosHabitacion('${h.num}')">◈ Gestionar servicios →</button>
      </div>
    </div>`).join('');
}

function irAServiciosHabitacion(num) {
  goTo('amenidades');
  setTimeout(() => {
    const row = document.getElementById(`amenidad-row-${num}`);
    if (row) {
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      row.classList.add('row-highlight');
      setTimeout(() => row.classList.remove('row-highlight'), 1800);
    }
  }, 120);
}

function abrirModalEditar(numHab) {
  const hab = habitacionesData.find(h => h.num === numHab);
  if (!hab) return;
  document.getElementById('modal-room-num').innerText = `${hab.num} · ${hab.nombre}`;
  document.getElementById('edit-room-name').value = hab.nombre;
  document.getElementById('edit-room-price').value = hab.precio;
  document.getElementById('edit-room-status').value = hab.estado;
  document.getElementById('edit-room-idx').value = habitacionesData.findIndex(h => h.num === numHab);
  showModal('modal-editar-hab');
}

function guardarCambiosHabitacion() {
  const idx = document.getElementById('edit-room-idx').value;
  if (idx === '') return;
  const hab = habitacionesData[idx];
  hab.nombre = document.getElementById('edit-room-name').value;
  hab.precio = parseFloat(document.getElementById('edit-room-price').value);
  hab.estado = document.getElementById('edit-room-status').value;
  closeModal('modal-editar-hab');
  sincronizarConSistemaPublico();
  renderizarTodo();
}

// ── Amenidades (matriz de servicios) ──
function renderAmenidadesPage() {
  const tbody = document.getElementById('amenidades-tbody');
  if (!tbody) return;
  tbody.innerHTML = habitacionesData.map(h => `
    <tr id="amenidad-row-${h.num}">
      <td><div class="td-name">${h.num}</div><div class="td-sub">${h.nombre}</div></td>
      ${AMENIDADES.map(a => `
        <td style="text-align:center">
          <label class="toggle-switch" title="${a.label}">
            <input type="checkbox" ${h[a.key] ? 'checked' : ''} onchange="toggleAmenidad('${h.num}','${a.key}',this.checked)">
            <span class="toggle-slider"></span>
          </label>
        </td>`).join('')}
      <td style="text-align:center">
        <span id="badge-${h.num}" class="badge ${contarActivos(h) === AMENIDADES.length ? 'badge-confirmed' : contarActivos(h) === 0 ? 'badge-pending' : 'badge-partial'}">
          ${contarActivos(h)}/${AMENIDADES.length}
        </span>
      </td>
    </tr>`).join('');
}

function toggleAmenidad(numHab, key, valor) {
  const hab = habitacionesData.find(h => h.num === numHab);
  if (!hab) return;
  hab[key] = valor;
  const n = contarActivos(hab);
  const badge = document.getElementById(`badge-${numHab}`);
  if (badge) {
    badge.textContent = `${n}/${AMENIDADES.length}`;
    badge.className = `badge ${n === AMENIDADES.length ? 'badge-confirmed' : n === 0 ? 'badge-pending' : 'badge-partial'}`;
  }
  sincronizarConSistemaPublico();
  renderHabitacionesDashboard();
  renderRoomsPage();
}

// ── Reportes ──
function renderReportes() {
  const tbody = document.getElementById('reporte-tbody');
  if (!tbody) return;
  tbody.innerHTML = reservas.map(r => `
    <tr>
      <td>${r.nombre} ${r.apellido}</td><td>${r.hab}</td>
      <td>${r.checkin}</td><td>${r.checkout || '—'}</td>
      <td>$${habitacionesData.find(h => h.num === r.hab)?.precio || 0}</td>
      <td>${r.pago}</td>
    </tr>`).join('');
}

// ── Excel ──
function exportarHabitacionesExcel() {
  const headers = ['Habitación', 'Tipo', 'Estado', 'Precio', ...AMENIDADES.map(a => a.label)];
  const data = [headers, ...habitacionesData.map(h => [h.num, h.nombre, h.estado, h.precio, ...AMENIDADES.map(a => h[a.key] ? 'Sí' : 'No')])];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(data), "Habitaciones");
  XLSX.writeFile(wb, "pacha_habitaciones.xlsx");
}

function exportarReservasExcel() {
  const data = [['Nombre', 'Apellido', 'DNI', 'Email', 'Teléfono', 'Edad', 'Sexo', 'Habitación', 'Check-in', 'Check-out', 'Estado', 'Pago', 'Acompañantes'],
    ...reservas.map(r => [r.nombre, r.apellido || '', r.dni, r.email || '', r.telefono || '', r.edad || '', r.sexo || '', r.hab, r.checkin, r.checkout || '', r.estado, r.pago, r.acompanantes?.map(a => a.nombre).join(', ') || ''])];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(data), "Reservas");
  XLSX.writeFile(wb, "pacha_reservas.xlsx");
}

function exportarReporteCompleto() { exportarHabitacionesExcel(); setTimeout(() => exportarReservasExcel(), 500); }

// ── Detalle / eliminar reserva ──
function verDetalleReserva(id) {
  const r = reservas.find(r => r.id === id);
  if (!r) return;
  const acompHtml = r.acompanantes?.length
    ? '<hr><strong>Acompañantes:</strong><ul>' + r.acompanantes.map(a => `<li><strong>${a.nombre}</strong> — DNI: ${a.dni || '—'} | Parentesco: ${a.parentesco || '—'} | Edad: ${a.edad || '—'} | Tel: ${a.telefono || '—'}</li>`).join('') + '</ul>'
    : '<hr><p>Sin acompañantes registrados.</p>';
  document.getElementById('detalle-content').innerHTML = `<p><strong>${r.nombre} ${r.apellido}</strong><br>DNI: ${r.dni}<br>Edad: ${r.edad || '—'} | Sexo: ${r.sexo || '—'}<br>Email: ${r.email || '—'} | Teléfono: ${r.telefono || '—'}<br>Habitación: ${r.hab}<br>Check-in: ${r.checkin} | Check-out: ${r.checkout || '—'}<br>Estado: ${r.estado} | Pago: ${r.pago}</p>${acompHtml}`;
  showModal('modal-detail');
}

function solicitarEliminarReserva(id) { reservaAEliminar = id; showModal('modal-confirm'); }

function confirmarEliminarReserva() {
  if (reservaAEliminar) {
    const reservaEliminada = reservas.find(r => r.id === reservaAEliminar);
    if (reservaEliminada) {
      actualizarEstadoHabitacion(reservaEliminada.hab, 'libre');
    }
    reservas = reservas.filter(r => r.id !== reservaAEliminar);
    reservaAEliminar = null;
    guardarReservasStorage();
    sincronizarConSistemaPublico();
    renderizarTodo();
    closeModal('modal-confirm');
  }
}

// ── Nueva reserva ──
function generarFormularioAcompanantes() {
  const num = parseInt(document.getElementById('num_acompanantes').value) || 0;
  const container = document.getElementById('acompanantes-container');
  if (!container) return;
  let html = '';
  for (let i = 1; i <= num; i++) {
    html += `<div class="acompanante-section"><div class="acompanante-title">👥 Acompañante ${i}</div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">NOMBRE COMPLETO</label><input class="form-input" id="acomp_${i}_nombre" placeholder="Nombre completo"></div>
        <div class="form-group"><label class="form-label">DNI / PASAPORTE</label><input class="form-input" id="acomp_${i}_dni" placeholder="Número de documento"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">PARENTESCO</label><input class="form-input" id="acomp_${i}_parentesco" placeholder="Esposo/a, hermano…"></div>
        <div class="form-group"><label class="form-label">EDAD</label><input class="form-input" id="acomp_${i}_edad" placeholder="Ej. 32 años"></div>
      </div>
      <div class="form-group"><label class="form-label">TELÉFONO</label><input class="form-input" id="acomp_${i}_telefono" placeholder="+51 999888777"></div>
    </div>`;
  }
  container.innerHTML = html || '<p style="color:var(--ps-muted);padding:20px;text-align:center;">Sin acompañantes. Cambia el número en la pestaña "Titular".</p>';
}

function toggleTermsCheckbox() { const cb = document.getElementById('terms_checkbox'); cb.checked = !cb.checked; }

function guardarReservaCompleta() {
  if (!document.getElementById('terms_checkbox').checked) { document.getElementById('terms_error').style.display = 'block'; return; }
  document.getElementById('terms_error').style.display = 'none';
  const nombre = document.getElementById('titular_nombre').value.trim();
  if (!nombre) { alert('Debes completar el nombre del titular'); return; }
  
  const numAcomp = parseInt(document.getElementById('num_acompanantes').value) || 0;
  const acompanantes = [];
  for (let i = 1; i <= numAcomp; i++) {
    const n = document.getElementById(`acomp_${i}_nombre`)?.value.trim();
    if (n) acompanantes.push({
      nombre: n,
      dni: document.getElementById(`acomp_${i}_dni`)?.value || '',
      parentesco: document.getElementById(`acomp_${i}_parentesco`)?.value || '',
      edad: document.getElementById(`acomp_${i}_edad`)?.value || '',
      telefono: document.getElementById(`acomp_${i}_telefono`)?.value || ''
    });
  }
  
  const habSeleccionada = document.getElementById('select_habitacion').value;
  reservas.push({
    id: nextId++,
    nombre,
    apellido: document.getElementById('titular_apellido').value || '',
    dni: document.getElementById('titular_dni').value || '00000000',
    email: document.getElementById('titular_email').value,
    telefono: document.getElementById('titular_telefono').value,
    edad: document.getElementById('titular_edad').value || '',
    sexo: document.getElementById('titular_sexo').value,
    hab: habSeleccionada,
    checkin: document.getElementById('checkin_date').value || new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
    checkout: document.getElementById('checkout_date').value || '',
    estado: document.getElementById('reserva_estado').value,
    pago: document.getElementById('reserva_pago').value,
    acompanantes
  });
  
  actualizarEstadoHabitacion(habSeleccionada, 'ocupada');
  guardarReservasStorage();

  ['titular_nombre', 'titular_apellido', 'titular_dni', 'titular_edad', 'titular_sexo', 'titular_email', 'titular_telefono', 'checkin_date', 'checkout_date'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('num_acompanantes').value = '0';
  document.getElementById('terms_checkbox').checked = false;
  generarFormularioAcompanantes();
  closeModal('modal-nueva');
  renderizarTodo();
  alert(`✅ Reserva creada para ${nombre} con ${acompanantes.length} acompañante(s)`);
}

// ── Navegación ──
function goTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const navMap = { dashboard: 'Dashboard', reservas: 'Reservas', huespedes: 'Huéspedes', habitaciones: 'Habitaciones', amenidades: 'Amenidades', reportes: 'Reportes Excel', ajustes: 'Ajustes' };
  const navItem = Array.from(document.querySelectorAll('.nav-item')).find(el => el.innerText.toLowerCase().includes((navMap[page] || page).toLowerCase()));
  if (navItem) navItem.classList.add('active');
  document.getElementById('topbar-title').innerText = navMap[page] || page.charAt(0).toUpperCase() + page.slice(1);
  if (page === 'dashboard') { renderHabitacionesDashboard(); renderActividadReciente(); actualizarStats(); }
  if (page === 'reservas') renderReservasTabla();
  if (page === 'huespedes') renderHuespedes();
  if (page === 'habitaciones') renderRoomsPage();
  if (page === 'amenidades') renderAmenidadesPage();
  if (page === 'reportes') renderReportes();
}

// ── Login / Logout ──
function doLogin() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'flex';
  document.getElementById('checkin_date').value = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
  // Primero cargar estados guardados (reservas web), luego sincronizar
  cargarEstadosDesdeStorage();
  sincronizarConSistemaPublico();
  renderizarTodo();
}

function cerrarSesion() {
  //document.getElementById('app').style.display = 'none';
  //document.getElementById('login-screen').style.display = 'flex';
  //document.getElementById('login-user').value = 'admin';
  //document.getElementById('login-pass').value = '';
  window.location.href = 'index.html';
}

function guardarAjustes() {
  const n = document.getElementById('hotel-name').value;
  document.querySelectorAll('.logo-text').forEach(el => el.innerText = n);
  alert('Configuración guardada');
}

// ── Modales ──
function showModal(id) {
  document.getElementById(id).style.display = 'flex';
  if (id === 'modal-nueva') {
    generarFormularioAcompanantes();
    document.querySelectorAll('.modal-tab').forEach(tab => {
      tab.onclick = () => {
        const target = tab.getAttribute('data-tabmodal');
        document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.tab-pane-modal').forEach(p => p.classList.remove('active-pane'));
        document.getElementById(target).classList.add('active-pane');
      };
    });
  }
}

function closeModal(id) { document.getElementById(id).style.display = 'none'; }

// ── Init ──
window.onload = () => {
  document.getElementById('login-screen').style.display = 'flex';
  llenarSelectHabitaciones();
  cargarEstadosDesdeStorage();
  sincronizarConSistemaPublico();
};