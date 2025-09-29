// === Highlight link nav aktif ===
const navLinks = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // reset semua link
        navLinks.forEach((link) => link.classList.remove('active'));
        // aktifkan link sesuai section
        const id = entry.target.getAttribute('id');
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  { threshold: 0.6 } // section minimal 60% terlihat
);
document
  .querySelectorAll('#beranda, #tentang, #program, #kontak')
  .forEach((section) => navObserver.observe(section));

// === Animasi section + counter ===
document.addEventListener('DOMContentLoaded', () => {
  // === Toggle Hamburger Menu ===
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      nav.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
    
    // Tutup menu saat klik di luar
    document.addEventListener('click', function(event) {
      const isClickInsideMenu = nav.contains(event.target);
      const isClickOnToggle = menuToggle.contains(event.target);
      
      if (!isClickInsideMenu && !isClickOnToggle && nav.classList.contains('active')) {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });
  }
  
  // Smooth scroll saat klik nav
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Tutup menu mobile setelah klik
        if (window.innerWidth <= 768 && nav.classList.contains('active')) {
          nav.classList.remove('active');
          if (menuToggle) menuToggle.classList.remove('active');
        }
      }
    });
  });
  
  const SECTION_IDS = ['beranda','tentang','program','kontak','stats'];
  const baseDelay = 120;
  const perSectionTimeouts = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const section = entry.target;
      let items = Array.from(section.querySelectorAll('.anim-item'));
      items.sort((a,b) => {
        const ao = a.dataset.order ? Number(a.dataset.order) : 0;
        const bo = b.dataset.order ? Number(b.dataset.order) : 0;
        return ao - bo;
      });
      function clearSectionTimeouts() {
        const arr = perSectionTimeouts.get(section);
        if (arr && arr.length) arr.forEach(t => clearTimeout(t));
        perSectionTimeouts.delete(section);
      }
      if (entry.isIntersecting) {
        clearSectionTimeouts();
        // animasi muncul satu per satu
        const timeouts = [];
        items.forEach((el, i) => {
          const extra = el.dataset.delay ? Number(el.dataset.delay) : 0;
          const delay = i * baseDelay + extra;
          const t = setTimeout(() => el.classList.add('show'), delay);
          timeouts.push(t);
        });
        perSectionTimeouts.set(section, timeouts);
        // khusus stats → jalankan counter
        if (section.id === 'stats') {
          const counters = section.querySelectorAll('.number');
          counters.forEach(counter => {
            if (counter.dataset.done) return;
            counter.dataset.done = "true";
            let start = 0;
            const target = parseInt(counter.getAttribute('data-target'));
            const suffix = counter.dataset.suffix || '';
            const duration = 1500;
            const stepTime = Math.max(Math.floor(duration / target), 20);
            const timer = setInterval(() => {
              start += Math.ceil(target / (duration / stepTime));
              if (start >= target) {
                counter.textContent = target + suffix;
                clearInterval(timer);
              } else {
                counter.textContent = start;
              }
              counter.classList.add('changed');
              setTimeout(() => counter.classList.remove('changed'), 150);
            }, stepTime);
          });
        }
      } else {
        clearSectionTimeouts();
        items.forEach(el => el.classList.remove('show'));
      }
    });
  }, { threshold: 0.25 });
  SECTION_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });
});