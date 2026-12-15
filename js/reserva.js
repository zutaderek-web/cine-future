/* CineFuture - reserva de butacas
   Todo es una simulación: no hay servidor ni cobros. Las butacas compradas se
   guardan en el navegador (localStorage) para que sigan bloqueadas. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  const DURACION = 5 * 60 * 1000;          // 5 minutos
  const MAXIMO = 8;                        // butacas por compra
  const FILAS = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const HORAS = ["12:30", "13:20", "14:10", "15:00", "16:15", "17:00", "18:20", "19:10", "20:00", "21:15", "22:30", "23:10"];
  const CLAVE = "cinefuture_butacas";

  const $ = (id) => document.getElementById(id);
  const parametros = new URLSearchParams(location.search);
  const peli = PELICULAS.find((p) => p.id === parametros.get("pelicula"));

  if (!peli) {
    $("sin-pelicula").classList.remove("d-none");
    return;
  }
  $("reserva").classList.remove("d-none");

  /* ---------- Almacenamiento (con respaldo en memoria si el navegador lo bloquea) ---------- */
  const memoria = {};
  function leer(almacen, clave) {
    try {
      const valor = window[almacen].getItem(clave);
      return valor === null ? memoria[clave] : JSON.parse(valor);
    } catch (e) { return memoria[clave]; }
  }
  function guardar(almacen, clave, valor) {
    memoria[clave] = valor;
    try { window[almacen].setItem(clave, JSON.stringify(valor)); } catch (e) { /* se usa la memoria */ }
  }
  const compradas = () => leer("localStorage", CLAVE) || {};

  /* ---------- Fechas y precios ---------- */
  const dos = (n) => String(n).padStart(2, "0");
  const aTexto = (f) => f.getFullYear() + "-" + dos(f.getMonth() + 1) + "-" + dos(f.getDate());
  const aFecha = (t) => { const [a, m, d] = t.split("-").map(Number); return new Date(a, m - 1, d); };
  const formato = (t, opciones) => aFecha(t).toLocaleDateString("es-PE", opciones);
  const esFeriado = (t) => FERIADOS.includes(t);
  const esEspecial = (t) => aFecha(t).getDay() === 0 || esFeriado(t);
  const precioDe = (t) => PRECIOS[peli.estado][esEspecial(t) ? "especial" : "normal"];
  const soles = (n) => "S/ " + n.toFixed(2);

  /* ---------- Números "al azar" que no cambian al recargar la página ---------- */
  function azar(semilla) {
    let h = 2166136261;
    for (const c of semilla) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return function () {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }

  function horariosDe(fecha) {
    const r = azar([peli.id, estado.sede, estado.version, fecha].join("|"));
    const libres = HORAS.slice();
    const elegidas = [];
    const cuantas = 4 + Math.floor(r() * 3);
    while (elegidas.length < cuantas) {
      const hora = libres.splice(Math.floor(r() * libres.length), 1)[0];
      elegidas.push({ hora: hora, sala: 1 + Math.floor(r() * 5) });
    }
    elegidas.sort((a, b) => a.hora.localeCompare(b.hora));

    // Hoy solo se muestran las funciones que todavía no empiezan
    const ahora = new Date();
    if (fecha !== aTexto(ahora)) return elegidas;
    const limite = dos(ahora.getHours()) + ":" + dos(ahora.getMinutes());
    return elegidas.filter((f) => f.hora > limite);
  }

  function fechasDisponibles() {
    const dia = new Date();
    dia.setHours(0, 0, 0, 0);
    // Los próximos estrenos se venden desde su fecha de estreno
    if (peli.estreno && aFecha(peli.estreno) > dia) dia.setTime(aFecha(peli.estreno).getTime());
    const lista = [];
    while (lista.length < 10) {
      const texto = aTexto(dia);
      if (horariosDe(texto).length) lista.push(texto);
      dia.setDate(dia.getDate() + 1);
    }
    return lista;
  }

  /* ---------- Estado de la reserva ---------- */
  const sedeInicial = SEDES.some((s) => s.id === parametros.get("sede")) ? parametros.get("sede") : SEDES[0].id;
  const estado = { version: 0, sede: sedeInicial, fecha: "", hora: "", sala: 1, elegidas: new Set() };

  const claveFuncion = () => [peli.id, estado.version, estado.sede, estado.fecha, estado.hora].join("|");
  const misButacas = () => compradas()[claveFuncion()] || [];

  function ocupadasDeEjemplo() {
    const r = azar("sala|" + claveFuncion());
    const lista = new Set();
    FILAS.forEach((f) => { for (let n = 1; n <= 12; n++) if (r() < 0.16) lista.add(f + n); });
    return lista;
  }

  /* ---------- Pintar la pantalla ---------- */
  function crear(etiqueta, clase, texto) {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  function botonOpcion(activa, alElegir) {
    const b = crear("button", "opcion" + (activa ? " activa" : ""));
    b.type = "button";
    b.setAttribute("aria-pressed", activa);
    b.addEventListener("click", alElegir);
    return b;
  }

  function cambiar(cambios) {
    Object.assign(estado, cambios);
    estado.elegidas.clear();
    $("r-aviso").classList.add("d-none");
    pintarTodo();
  }

  function pintarPelicula() {
    const version = peli.versiones[estado.version];
    $("r-poster").src = version.poster;
    $("r-poster").alt = "Póster de " + peli.titulo;
    $("r-titulo").textContent = peli.titulo;
    $("r-datos").textContent = peli.genero + ", " + version.nombre.toLowerCase();
    const prox = peli.estado === "proximo";
    $("r-estado").textContent = prox ? "Preventa. " + peli.textoEstreno : "En cartelera";
    $("r-estado").className = "badge text-wrap " + (prox ? "bg-magenta" : "bg-cian");

    $("r-versiones").replaceChildren(...peli.versiones.map((v, i) => {
      const b = botonOpcion(i === estado.version, () => cambiar({ version: i }));
      b.textContent = v.nombre;
      return b;
    }));
  }

  function pintarFunciones() {
    const fechas = fechasDisponibles();
    if (!fechas.includes(estado.fecha)) estado.fecha = fechas[0];

    const posicion = $("r-fechas").scrollLeft;
    $("r-fechas").replaceChildren(...fechas.map((t) => {
      const b = botonOpcion(t === estado.fecha, () => cambiar({ fecha: t }));
      b.append(crear("small", "", formato(t, { weekday: "short" })), formato(t, { day: "numeric", month: "short" }));
      if (esEspecial(t)) {
        b.append(crear("span", "punto"));
        b.title = esFeriado(t) ? "Feriado" : "Domingo";
      }
      return b;
    }));
    $("r-fechas").scrollLeft = posicion;

    const horarios = horariosDe(estado.fecha);
    let funcion = horarios.find((h) => h.hora === estado.hora) || horarios[0];
    estado.hora = funcion.hora;
    estado.sala = funcion.sala;
    $("r-horas").replaceChildren(...horarios.map((h) => {
      const b = botonOpcion(h.hora === estado.hora, () => cambiar({ hora: h.hora }));
      b.append(h.hora, crear("small", "", "Sala " + h.sala));
      return b;
    }));

    const tipo = esFeriado(estado.fecha) ? "Tarifa de feriado" : esEspecial(estado.fecha) ? "Tarifa de domingo" : "Tarifa regular";
    $("r-tarifa").textContent = tipo + ": " + soles(precioDe(estado.fecha)) + " por entrada";
  }

  function pintarSala() {
    const mias = misButacas();
    const ocupadas = ocupadasDeEjemplo();
    const enfocada = document.activeElement && document.activeElement.dataset.butaca;

    $("r-mapa").replaceChildren(...FILAS.map((letra) => {
      const fila = crear("div", "fila");
      fila.append(crear("span", "fila-letra", letra));
      for (let n = 1; n <= 12; n++) {
        const codigo = letra + n;
        const b = crear("button", "butaca", n);
        b.type = "button";
        b.dataset.butaca = codigo;
        let situacion = "libre";
        if (mias.includes(codigo)) { situacion = "comprada por ti"; b.classList.add("comprada"); b.disabled = true; }
        else if (ocupadas.has(codigo)) { situacion = "ocupada"; b.classList.add("ocupada"); b.disabled = true; }
        else if (estado.elegidas.has(codigo)) { situacion = "seleccionada"; b.classList.add("elegida"); }
        b.setAttribute("aria-label", "Butaca " + codigo + ", " + situacion);
        b.setAttribute("aria-pressed", estado.elegidas.has(codigo));
        b.title = codigo + " (" + situacion + ")";
        b.addEventListener("click", () => alternar(codigo));
        fila.append(b);
        if (n === 6) fila.append(crear("span"));   // pasillo
      }
      fila.append(crear("span", "fila-letra", letra));
      return fila;
    }));

    if (enfocada) {
      const b = $("r-mapa").querySelector('[data-butaca="' + enfocada + '"]');
      if (b) b.focus({ preventScroll: true });
    }
  }

  const listaElegidas = () => Array.from(estado.elegidas).sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

  function pintarResumen() {
    const lista = listaElegidas();
    $("r-lista").textContent = lista.length ? lista.join(", ") : "ninguna";
    $("r-total").textContent = soles(lista.length * precioDe(estado.fecha));
    $("r-continuar").disabled = lista.length === 0;
  }

  function pintarTodo() {
    pintarPelicula();
    pintarFunciones();
    pintarSala();
    pintarResumen();
  }

  function avisar(texto) {
    $("r-aviso").textContent = texto;
    $("r-aviso").classList.remove("d-none");
  }

  function alternar(codigo) {
    if (procesando || vencido) return;
    // Después de una compra, la siguiente empieza con 5 minutos nuevos
    if ($("reloj").classList.contains("detenido")) iniciarReloj(true);
    $("r-aviso").classList.add("d-none");
    if (estado.elegidas.has(codigo)) estado.elegidas.delete(codigo);
    else if (estado.elegidas.size >= MAXIMO) avisar("Puedes comprar hasta " + MAXIMO + " butacas por vez. Quita una para elegir otra.");
    else estado.elegidas.add(codigo);
    pintarSala();
    pintarResumen();
  }

  /* ---------- Temporizador de 5 minutos ---------- */
  const claveReloj = "cinefuture_reloj_" + peli.id;
  let limite = 0;
  let intervalo = null;
  let vencido = false;

  function iniciarReloj(nuevo) {
    limite = leer("sessionStorage", claveReloj) || 0;
    // Si se recarga la página, el tiempo continúa donde estaba
    if (nuevo || limite <= Date.now()) {
      limite = Date.now() + DURACION;
      guardar("sessionStorage", claveReloj, limite);
    }
    vencido = false;
    $("reloj").classList.remove("detenido");
    $("reloj-texto").textContent = "Tiempo para completar tu compra";
    clearInterval(intervalo);
    intervalo = setInterval(actualizarReloj, 250);
    actualizarReloj();
  }

  function actualizarReloj() {
    const resta = Math.max(0, limite - Date.now());
    const segundos = Math.ceil(resta / 1000);
    $("reloj-tiempo").textContent = dos(Math.floor(segundos / 60)) + ":" + dos(segundos % 60);
    $("reloj-barra").style.transform = "scaleX(" + resta / DURACION + ")";
    $("reloj").classList.toggle("urgente", segundos <= 60);
    if (resta === 0) tiempoAgotado();
  }

  const modalPago = new bootstrap.Modal($("modal-pago"));
  const modalExito = new bootstrap.Modal($("modal-exito"));
  const modalTiempo = new bootstrap.Modal($("modal-tiempo"));

  // Se registra en qué momento está la ventana de pago
  let ventanaPago = "cerrada";
  [["show", "abriendo"], ["shown", "abierta"], ["hide", "cerrando"], ["hidden", "cerrada"]].forEach(([evento, valor]) => {
    $("modal-pago").addEventListener(evento + ".bs.modal", () => { ventanaPago = valor; });
  });
  $("modal-pago").addEventListener("shown.bs.modal", () => $("celular").focus());

  // Cierra la ventana de pago y ejecuta la siguiente acción cuando termina de cerrarse
  function cerrarPagoY(accion) {
    const ventana = $("modal-pago");
    if (ventanaPago === "cerrada") { accion(); return; }
    const cerrar = () => {
      ventana.addEventListener("hidden.bs.modal", accion, { once: true });
      modalPago.hide();
    };
    // Bootstrap ignora hide() mientras la ventana se abre o se cierra
    if (ventanaPago === "abierta") cerrar();
    else if (ventanaPago === "abriendo") ventana.addEventListener("shown.bs.modal", cerrar, { once: true });
    else ventana.addEventListener("hidden.bs.modal", accion, { once: true });
  }

  function tiempoAgotado() {
    clearInterval(intervalo);
    vencido = true;
    estado.elegidas.clear();
    pintarSala();
    pintarResumen();
    cerrarPagoY(() => modalTiempo.show());
  }

  $("tiempo-reintentar").addEventListener("click", () => {
    modalTiempo.hide();
    iniciarReloj(true);
    pintarTodo();
  });

  /* ---------- Pago simulado ---------- */
  let procesando = false;

  $("r-continuar").addEventListener("click", () => {
    if (procesando || vencido || !estado.elegidas.size) return;
    if ($("reloj").classList.contains("detenido")) iniciarReloj(true);
    const total = soles(estado.elegidas.size * precioDe(estado.fecha));
    $("pago-resumen").textContent = peli.titulo + ". Butacas " + listaElegidas().join(", ") + ". Total: " + total + ".";
    $("pago-boton").textContent = "Yapear " + total;
    $("pago-boton").disabled = false;
    modalPago.show();
  });

  $("form-pago").addEventListener("submit", (e) => {
    e.preventDefault();
    if (procesando || vencido) return;

    // La función podría haber empezado o las butacas venderse en otra pestaña
    const mias = misButacas();
    const lista = listaElegidas();
    if (!horariosDe(estado.fecha).some((h) => h.hora === estado.hora) || lista.some((b) => mias.includes(b))) {
      cerrarPagoY(() => {
        cambiar({});
        avisar("Esa función o esas butacas ya no están disponibles. Elige de nuevo.");
      });
      return;
    }

    procesando = true;
    clearInterval(intervalo);               // el pago se envió a tiempo
    $("pago-boton").disabled = true;
    $("pago-boton").innerHTML = '<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Procesando…';

    // Se bloquean las butacas de inmediato
    const todas = compradas();
    const clave = claveFuncion();
    todas[clave] = (todas[clave] || []).concat(lista);
    guardar("localStorage", CLAVE, todas);

    const detalle = [
      ["Código", "CF-" + Math.random().toString(36).slice(2, 8).toUpperCase()],
      ["Película", peli.titulo + " (" + peli.versiones[estado.version].nombre + ")"],
      ["Sede", SEDES.find((s) => s.id === estado.sede).nombre],
      ["Función", formato(estado.fecha, { weekday: "long", day: "numeric", month: "long" }) + ", " + estado.hora + ", sala " + estado.sala],
      ["Butacas", lista.join(", ")],
      ["Total", soles(lista.length * precioDe(estado.fecha))]
    ];

    setTimeout(() => {
      procesando = false;
      sessionStorageBorrar();
      $("exito-detalle").replaceChildren(...detalle.flatMap(([a, b]) => [crear("dt", "", a), crear("dd", "", b)]));
      $("celular").value = "";              // el número no se guarda
      estado.elegidas.clear();
      pintarSala();
      pintarResumen();
      $("reloj").classList.add("detenido");
      $("reloj").classList.remove("urgente");
      $("reloj-texto").textContent = "Compra completada a tiempo";
      cerrarPagoY(() => modalExito.show());
    }, 1400);
  });

  function sessionStorageBorrar() {
    delete memoria[claveReloj];
    try { sessionStorage.removeItem(claveReloj); } catch (e) { /* sin almacenamiento */ }
  }

  /* ---------- Otros controles ---------- */
  SEDES.forEach((s) => $("r-sede").add(new Option(s.nombre, s.id)));
  $("r-sede").value = estado.sede;
  $("r-sede").addEventListener("change", (e) => cambiar({ sede: e.target.value }));

  $("r-reiniciar").addEventListener("click", () => {
    if (!confirm("Se liberarán todas las butacas que compraste en esta demostración. ¿Continuar?")) return;
    guardar("localStorage", CLAVE, {});
    cambiar({});
  });

  // Si se compra en otra pestaña, esta sala se actualiza
  window.addEventListener("storage", (e) => {
    if (e.key !== CLAVE) return;
    const mias = misButacas();
    mias.forEach((b) => estado.elegidas.delete(b));
    pintarSala();
    pintarResumen();
  });

  // El reloj queda debajo de la cabecera
  const ajustar = () => document.documentElement.style.setProperty("--alto-cabecera", document.querySelector(".cabecera .navbar > .container").parentElement.offsetHeight + "px");
  ajustar();
  window.addEventListener("resize", ajustar);

  pintarTodo();
  iniciarReloj(false);
});
