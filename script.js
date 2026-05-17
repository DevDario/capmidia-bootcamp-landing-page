const App = {
  elements: {},

  init() {
    this.cacheElements();
    this.initHeader();
    this.initSmoothScroll();
    this.initMobileMenu();
    this.initSlider();
    this.initCounters();
    this.initReveal();
    this.initVideo();
    this.initForm();
  },

  cacheElements() {
    this.elements = {
      header: document.getElementById('header'),
      hamburger: document.getElementById('hamburger'),
      navLinks: document.getElementById('navLinks'),
      sliderTrack: document.getElementById('sliderTrack'),
      sliderDots: document.getElementById('sliderDots'),
      form: document.getElementById('form'),
      heroVideo: document.getElementById('heroVideo'),
      videoOverlay: document.getElementById('videoOverlay'),
      playBtn: document.getElementById('playBtn'),
    };
  },

  initHeader() {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          this.elements.header.classList.toggle('scrolled', window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  },

  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        this.elements.navLinks.classList.remove('open');
        this.elements.hamburger.classList.remove('active');
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth',
        });
      });
    });
  },

  initMobileMenu() {
    const { hamburger, navLinks } = this.elements;
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    document.addEventListener('click', e => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      }
    });
  },

  initSlider() {
    const track = this.elements.sliderTrack;
    if (!track) return;

    const items = track.querySelectorAll('.slider__item');
    const dotsContainer = this.elements.sliderDots;
    const prevBtn = document.querySelector('.slider__btn--prev');
    const nextBtn = document.querySelector('.slider__btn--next');
    let current = 0;
    let autoplay;

    const goTo = index => {
      current = ((index % items.length) + items.length) % items.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      track.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      dotsContainer.querySelectorAll('.slider__dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    };

    items.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `slider__dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ir para imagem ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    const startAutoplay = () => {
      autoplay = setInterval(() => goTo(current + 1), 4000);
    };

    const stopAutoplay = () => clearInterval(autoplay);

    startAutoplay();
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    goTo(0);
  },

  initCounters() {
    const counters = document.querySelectorAll('.stat__number');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const update = () => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            return;
          }
          el.textContent = current;
          requestAnimationFrame(update);
        };
        update();
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  },

  initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = parseInt(entry.target.dataset.delay, 10) || 0;
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    els.forEach(el => observer.observe(el));
  },

  initVideo() {
    const { heroVideo, videoOverlay, playBtn } = this.elements;
    if (!heroVideo || !videoOverlay) return;

    const play = () => {
      heroVideo.play().catch(() => {});
      videoOverlay.classList.add('hidden');
    };

    const pause = () => {
      heroVideo.pause();
      videoOverlay.classList.remove('hidden');
    };

    videoOverlay.addEventListener('click', play);
    playBtn.addEventListener('click', play);

    heroVideo.addEventListener('click', () => {
      if (heroVideo.paused) {
        play();
      } else {
        pause();
      }
    });

    heroVideo.addEventListener('ended', () => {
      videoOverlay.classList.remove('hidden');
    });
  },

  initForm() {
    const form = this.elements.form;
    if (!form) return;

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('.btn--primary');
      btn.classList.add('btn--loading');

      const whatsappLink = 'https://chat.whatsapp.com/BDokgPqm1GdLGYBL4SFbPC?mode=ems_wa_t';
      const formData = new FormData(form);
      const formspreeUrl = form.getAttribute('data-formspree');

      try {
        const res = await fetch(formspreeUrl, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });

        if (res.ok) {
          window.location.href = whatsappLink;
        } else {
          alert('Erro na submissão. Tenta novamente.');
        }
      } catch {
        alert('Problema de conexão. Verifica a internet e tenta novamente.');
      } finally {
        btn.classList.remove('btn--loading');
      }
    });
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
