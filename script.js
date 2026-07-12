$(document).ready(function() {

  // 1. تحريك الشادو (Glow) ورا الماوس في الشاشة
  $(document).on('mousemove', function(e) {
    $('.cursor-glow').css({
      left: e.clientX + 'px',
      top: e.clientY + 'px'
    });
  });

  // تكبير تأثير الشادو لما الماوس يقف على أي كارت أو زرار
  $('.interactive-card, .btn, .nav-link').on('mouseenter', function() {
    $('.cursor-glow').css({
      width: '450px',
      height: '450px',
      background: 'radial-gradient(circle, rgba(14, 165, 233, 0.25) 0%, rgba(15, 23, 42, 0) 70%)'
    });
  }).on('mouseleave', function() {
    $('.cursor-glow').css({
      width: '350px',
      height: '350px',
      background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(15, 23, 42, 0) 70%)'
    });
  });

  // 2. تأثير الـ Click (التاب يكبر وينور لما تدوسي عليه)
  $('.interactive-card').on('click', function() {
    // نشيل التأثير من أي كارت تاني
    $('.interactive-card').removeClass('active-tab');
    // نضيف التأثير للكارت اللي انداس عليه بس
    $(this).addClass('active-tab');
  });

  // 3. Smooth Scroll للينكات
  $("a.nav-link, .hero-section a").on('click', function(event) {
    if (this.hash !== "") {
      event.preventDefault();
      var hash = this.hash;
      $('html, body').animate({
        scrollTop: $(hash).offset().top - 70
      }, 500);
    }
  });

  // 4. ظهور الكروت بنعومة أول ما الموقع يفتح
  $(".interactive-card").hide().fadeIn(800);

});