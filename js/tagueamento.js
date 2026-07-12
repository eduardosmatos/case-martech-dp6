// Preencha este arquivo com qualquer código que você necessite para realizar a
// coleta, desde a biblioteca analytics.js, gtag.js ou o snippet do Google Tag 
// Manager. No último caso, não é necessário implementar a tag <noscript>.
// O ambiente dispõe da jQuery 3.5.1, então caso deseje, poderá utilizá-la
// para fazer a sua coleta.
// Caso tenha alguma dúvida sobre o case, não hesite em entrar em contato.


document.addEventListener('DOMContentLoaded', function () {

  var linkContato = document.querySelector('.menu-lista-contato');
  if (linkContato) {
    linkContato.addEventListener('click', function () {
      gtag('event', 'click', {
        page_location: window.location.href,
        element_name: 'entre_em_contato',
        element_group: 'menu'
      });
    });
  }

  var linkDownload = document.querySelector('.menu-lista-download');
  if (linkDownload) {
    linkDownload.addEventListener('click', function () {
      gtag('event', 'file_download', {
        page_location: window.location.href,
        element_name: 'download_pdf',
        element_group: 'menu'
      });
    });
  }


  var cardsMontadoras = document.querySelectorAll('.card-montadoras');
  cardsMontadoras.forEach(function (card) {
    card.addEventListener('click', function () {
      gtag('event', 'click', {
        page_location: window.location.href,
        element_name: card.getAttribute('data-id'),
        element_group: 'ver_mais'
      });
    });
  });


  var form = document.querySelector('#form-contato');
  if (form) {
    var formJaIniciado = false;

    var campos = form.querySelectorAll('input, textarea, select');
    campos.forEach(function (campo) {
      campo.addEventListener('input', function () {
        if (!formJaIniciado) {
          formJaIniciado = true;
          gtag('event', 'form_start', {
            page_location: window.location.href,
            form_id: form.id,
            form_name: form.getAttribute('name') || form.id,
            form_destination: form.action || window.location.href
          });
        }
      });
    });

    form.addEventListener('submit', function () {
      var botaoEnviar = form.querySelector('button[type="submit"], input[type="submit"]');
      gtag('event', 'form_submit', {
        page_location: window.location.href,
        form_id: form.id,
        form_name: form.getAttribute('name') || form.id,
        form_destination: form.action || window.location.href,
        form_submit_text: botaoEnviar ? (botaoEnviar.innerText || botaoEnviar.value) : ''
      });
    });

    var lightboxEstavaAberto = false;
    var observer = new MutationObserver(function () {
      var aberto = document.body.classList.contains('lightbox-open');
      if (aberto && !lightboxEstavaAberto) {
        gtag('event', 'view_form_success', {
          page_location: window.location.href,
          form_id: form.id,
          form_name: form.getAttribute('name') || form.id
        });
      }
      lightboxEstavaAberto = aberto;
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

});