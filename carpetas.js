/* Convierte cada opción en una carpeta. El clic sigue abriendo la ventana de precios. */
(function () {
  var head = function (t) { return '<i class="h">' + t + '</i>'; };
  var row = function (a, b) { return '<span class="row"><span>' + a + '</span><span>' + b + '</span></span>'; };
  var grid = '<span class="g"><i></i><i></i><i></i></span>';
  var VISTAS = {
    menu: head('Carta · Mesa 4') + row('Lomito', '$ —') + row('Pizza', '$ —') + row('Limonada', '$ —'),
    presentacion: head('Tu negocio') + '<i style="width:80%"></i><i style="width:60%"></i>' + grid,
    medida: head('Calculá tu presupuesto') + row('Hectáreas', '20') + '<i></i><span class="btnp">Enviar por WhatsApp</span>',
    tienda: head('Catálogo') + grid + '<span class="btnp">Pedir</span>',
    nube: head('Mi tienda · Carrito (1)') + grid + grid
  };
  var abierta = null;
  function cerrar() { if (abierta) abierta.classList.remove('open'); abierta = null; }

  document.querySelectorAll('#mosaic .tile[data-id]').forEach(function (t) {
    var titulo = t.querySelector('strong').textContent;
    var resumen = t.querySelector('.t-sum').textContent;
    var precio = t.querySelector('.t-price').textContent;
    var vista = '<span class="p">' + (VISTAS[t.dataset.id] || VISTAS.presentacion) + '</span>';
    t.innerHTML = '<span class="f-back"></span>' +
      '<span class="f-sheet s1"></span><span class="f-sheet s2"></span>' +
      '<span class="f-sheet s3" aria-hidden="true">' + vista + '</span>' +
      '<span class="f-front"><strong></strong><small></small><b></b></span>';
    t.querySelector('.f-front strong').textContent = titulo;
    t.querySelector('small').textContent = resumen;
    t.querySelector('.f-front b').textContent = precio;

    var toque = false;
    t.addEventListener('pointerdown', function (e) { toque = e.pointerType !== 'mouse'; });
    /* en el celu: primer toque abre la carpeta, segundo toque abre los precios */
    t.addEventListener('click', function (e) {
      if (!toque || t === abierta) { cerrar(); return; }
      e.stopImmediatePropagation();
      cerrar(); abierta = t; t.classList.add('open');
      t.querySelector('.f-front b').textContent = 'Tocá de nuevo para ver más';
      setTimeout(function () { t.querySelector('.f-front b').textContent = precio; }, 2500);
    }, true);
    t.addEventListener('pointermove', function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
    });
  });
  document.addEventListener('pointerdown', function (e) { if (abierta && !abierta.contains(e.target)) cerrar(); });
})();
