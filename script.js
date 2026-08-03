/* ================================================================
   You should not need to edit this file for a normal client job.
   Everything customizable lives in index.html and style.css.
   This file just makes the buttons/nav/filters/form actually work.
================================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close the mobile menu automatically after tapping a link
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 2. Menu category filter buttons ---------- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var menuCards = document.querySelectorAll('.menu-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      // Highlight the active button
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      // Show/hide menu cards based on category
      menuCards.forEach(function (card) {
        var matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ---------- 3. Back-to-top button ---------- */
  var backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 4. Contact form (no server needed) ----------
     This does basic validation and shows a confirmation message.
     To actually RECEIVE these messages, connect the form to a
     free service like Formspree (see the setup notes in README.md) —
     no coding required, just paste a form ID.
  ---------------------------------------------------------- */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      status.textContent = 'Please fill out every field before sending.';
      status.className = 'form-status error';
      return;
    }
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'form-status error';
      return;
    }

    // Placeholder success behavior until a form service is connected
    status.textContent = 'Thanks, ' + name + '! Your message has been sent.';
    status.className = 'form-status success';
    form.reset();
  });

  /* ---------- 5. Auto-update footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});