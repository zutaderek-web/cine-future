/* CineFuture - funciones generales (jQuery + Bootstrap) */

/* Plugin propio de jQuery: cuenta de 0 hasta el número cuando el elemento aparece en pantalla */
(function ($) {
  $.fn.contadorAlVer = function () {
    return this.each(function () {
      var $numero = $(this);
      var meta = Number($numero.data("contador"));
      var $caja = $numero.parent();
      if (!("IntersectionObserver" in window)) return;

      $caja.addClass("oculto");
      var observador = new IntersectionObserver(function (entradas) {
        if (!entradas[0].isIntersecting) return;
        observador.disconnect();
        $caja.removeClass("oculto");
        $({ valor: 0 }).animate({ valor: meta }, {
          duration: 1400,
          step: function (v) { $numero.text(Math.floor(v)); },
          complete: function () { $numero.text(meta); }
        });
      });
      observador.observe(this);
    });
  };
})(jQuery);

$(function () {
  /* Sombra en la cabecera y botón para volver arriba */
  var $subir = $(".subir");
  $(window).on("scroll", function () {
    var y = window.scrollY;
    $(".cabecera").toggleClass("con-sombra", y > 10);
    $subir.toggleClass("visible", y > 500);
  });
  $subir.on("click", function () { window.scrollTo({ top: 0 }); });

  $("[data-contador]").contadorAlVer();

  /* ---------- Películas: pestañas, buscador y sede elegida ---------- */
  if ($("#tab-proximos").length) {
    var abrirSegunEnlace = function () {
      var id = location.hash === "#proximos" ? "#tab-proximos" : "#tab-cartelera";
      bootstrap.Tab.getOrCreateInstance($(id)[0]).show();
    };
    if (location.hash) abrirSegunEnlace();
    $(window).on("hashchange", abrirSegunEnlace);

    var sede = new URLSearchParams(location.search).get("sede");
    if (sede && /^[a-z-]+$/.test(sede)) {
      var nombre = sede.split("-").map(function (p) { return p.charAt(0).toUpperCase() + p.slice(1); }).join(" ");
      $("#aviso-sede").removeClass("d-none").text("Sede elegida: CineFuture " + nombre + ". Ahora escoge una película.");
      $('a[href^="reserva.html"]').each(function () {
        $(this).attr("href", $(this).attr("href") + "&sede=" + sede);
      });
    }

    var sinTildes = function (t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var filtrar = function () {
      var texto = sinTildes($("#buscar").val().trim());
      $(".tab-pane .peli").each(function () {
        var datos = $(this).find(".card-title, .peli-datos").text();
        $(this).parent().toggleClass("d-none", sinTildes(datos).indexOf(texto) === -1);
      });
      var activo = $(".nav-pills .nav-link.active").data("bs-target");
      $("#sin-resultados").toggleClass("d-none", $(activo + " .peli").parent().not(".d-none").length > 0);
    };
    $("#buscar").on("input", filtrar);
    $('[data-bs-toggle="pill"]').on("shown.bs.tab", filtrar);
  }

  /* ---------- Cines: botón "Ver en el mapa" ---------- */
  $(".ver-mapa").on("click", function () {
    var lat = $(this).data("lat"), lng = $(this).data("lng"), nombre = $(this).data("nombre");
    $("#mapa-titulo").text(nombre);
    $("#mapa-iframe").attr({
      src: "https://maps.google.com/maps?q=" + lat + "," + lng + "&z=15&hl=es&output=embed",
      title: "Mapa de " + nombre
    });
    $("#mapa-enlace").attr("href", "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lng);
    document.getElementById("mapa").scrollIntoView();
  });

  /* ---------- Chocolatería: filtros y pedido ---------- */
  $(".btn-filtro").on("click", function () {
    var filtro = $(this).data("filtro");
    $(".btn-filtro").removeClass("active").attr("aria-pressed", "false");
    $(this).addClass("active").attr("aria-pressed", "true");
    $(".producto").each(function () {
      var mostrar = filtro === "todos" || $(this).data("categoria") === filtro;
      $(this).stop(true, true)[mostrar ? "fadeIn" : "hide"](250);
    });
  });

  var pedido = {};
  var pintarPedido = function () {
    var $lista = $("#pedido-lista").empty();
    var total = 0, cantidad = 0;
    $.each(pedido, function (nombre, item) {
      total += item.precio * item.cantidad;
      cantidad += item.cantidad;
      var $li = $('<li class="list-group-item d-flex justify-content-between align-items-center"></li>');
      $li.append($("<span></span>").text(item.cantidad + " × " + nombre));
      $li.append($('<button type="button" class="btn btn-sm btn-contorno">Quitar</button>').on("click", function () {
        if (--item.cantidad === 0) delete pedido[nombre];
        pintarPedido();
      }));
      $lista.append($li);
    });
    $("#pedido-cantidad").text(cantidad);
    $("#pedido-total").text("S/ " + total.toFixed(2));
    $("#pedido-vacio").toggleClass("d-none", cantidad > 0);
    $("#pedido-confirmar").prop("disabled", cantidad === 0);
  };

  $(".agregar").on("click", function () {
    var $boton = $(this);
    var nombre = $boton.data("nombre");
    pedido[nombre] = pedido[nombre] || { precio: Number($boton.data("precio")), cantidad: 0 };
    pedido[nombre].cantidad++;
    $("#pedido-ok").addClass("d-none");
    pintarPedido();
    $boton.html('<i class="bi bi-check-lg"></i> Agregado');
    setTimeout(function () { $boton.html('<i class="bi bi-plus-lg"></i> Agregar'); }, 900);
  });

  $("#pedido-confirmar").on("click", function () {
    pedido = {};
    pintarPedido();
    $("#pedido-ok").removeClass("d-none");
  });

  /* ---------- Formulario de contacto ---------- */
  $("#form-contacto").on("submit", function (e) {
    e.preventDefault();
    $("#contacto-ok").addClass("d-none");
    if (!this.checkValidity()) {
      $(this).addClass("was-validated");
      $(this).find(":invalid").first().trigger("focus");
      return;
    }
    this.reset();
    $(this).removeClass("was-validated");
    $("#contacto-ok").removeClass("d-none");
  });
});
