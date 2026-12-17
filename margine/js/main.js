/* Margine V5 — calm reveals and the water table */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal once as sections enter the viewport. */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function showAll() {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -7% 0px',
      threshold: 0.06
    });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* The water table: four word states, one sentence, one crossfade. */
  var stage = document.querySelector('[data-tide]');
  if (!stage) return;

  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-tide-state]'));
  var images = Array.prototype.slice.call(stage.querySelectorAll('[data-tide-img]'));
  var sentence = document.querySelector('[data-tide-say]');

  var words = {
    bassa: 'The reef stair shows itself.',
    media: 'The first threshold disappears.',
    alta: 'Water covers the lower steps; the vaults stay dry.',
    equinozio: 'The sea enters the loggia.'
  };

  function setTide(state) {
    if (!words[state]) return;

    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-tide-state') === state ? 'true' : 'false');
    });

    images.forEach(function (image) {
      var active = image.getAttribute('data-tide-img') === state;
      image.classList.toggle('is-active', active);
      if (active) {
        image.removeAttribute('aria-hidden');
      } else {
        image.setAttribute('aria-hidden', 'true');
      }
    });

    if (sentence) {
      sentence.textContent = words[state];
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      setTide(button.getAttribute('data-tide-state'));
    });
  });
})();
