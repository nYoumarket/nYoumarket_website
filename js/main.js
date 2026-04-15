/* ═══════════════════════════════════════════
   nYouMarket — Main JS
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Nav scroll effect ──
  const nav = document.querySelector('.site-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ── Mobile nav toggle ──
  const toggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('nav-mobile');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  // ── Scroll reveal ──
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          const delay = target.dataset.delay || 0;
          setTimeout(() => target.classList.add('revealed'), delay);
          io.unobserve(target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('revealed'));
  }

  // ── Reading progress bar ──
  const bar = document.getElementById('reading-progress');
  if (bar) {
    window.addEventListener('scroll', () => {
      const total = document.body.scrollHeight - window.innerHeight;
      bar.style.width = `${(window.scrollY / total) * 100}%`;
    }, { passive: true });
  }

  // ── FAQ accordion ──
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Filter tabs ──
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.filter-group');
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ── Metric bars animated fill ──
  const metricFills = document.querySelectorAll('.metric-fill');
  if (metricFills.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.style.width = target.dataset.width || '0%';
        }
      });
    }, { threshold: 0.5 });
    metricFills.forEach(f => io.observe(f));
  }

  // ── Stat counter animation ──
  const statNums = document.querySelectorAll('[data-count]');
  if (statNums.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        const end = parseFloat(target.dataset.count);
        const suffix = target.dataset.suffix || '';
        const prefix = target.dataset.prefix || '';
        const duration = 1600;
        const start = performance.now();
        const isDecimal = String(end).includes('.');
        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const val = end * ease;
          target.textContent = prefix + (isDecimal ? val.toFixed(1) : Math.round(val).toLocaleString()) + suffix;
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        io.unobserve(target);
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => io.observe(el));
  }

  // ── TOC active state on scroll ──
  const tocItems = document.querySelectorAll('.toc-item');
  if (tocItems.length) {
    const articleHeadings = document.querySelectorAll('.article-body h2, .article-body h3');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tocItems.forEach(item => {
            item.classList.toggle('active', item.dataset.target === id);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    articleHeadings.forEach(h => io.observe(h));
  }

  // ── Tool calculator (ROI) ──
  const roiForm = document.getElementById('roi-form');
  if (roiForm) {
    const calcBtn = document.getElementById('roi-calc-btn');
    calcBtn?.addEventListener('click', () => {
      const spend = parseFloat(document.getElementById('roi-spend')?.value) || 0;
      const revenue = parseFloat(document.getElementById('roi-revenue')?.value) || 0;
      if (spend <= 0) return;
      const roi = ((revenue - spend) / spend) * 100;
      const net = revenue - spend;
      const cpp = spend / revenue;
      const panel = document.getElementById('roi-results');
      if (panel) {
        panel.querySelector('#r-roi').textContent = roi.toFixed(1) + '%';
        panel.querySelector('#r-net').textContent = '$' + net.toLocaleString();
        panel.querySelector('#r-cpp').textContent = '$' + cpp.toFixed(2);
        panel.style.display = 'grid';
        panel.classList.add('animate-fade-up');
      }
    });
  }

  // ── Email Subject Line Tester ──
  const sltForm = document.getElementById('slt-form');
  if (sltForm) {
    const sltBtn = document.getElementById('slt-btn');
    const sltInput = document.getElementById('slt-input');
    sltBtn?.addEventListener('click', () => {
      const subject = sltInput?.value?.trim();
      if (!subject) return;
      const len = subject.length;
      const hasEmoji = /\p{Emoji}/u.test(subject);
      const hasPowerWords = /free|you|now|new|secret|proven|results/i.test(subject);
      const hasQuestion = subject.includes('?');
      let score = 50;
      if (len >= 30 && len <= 50) score += 15;
      else if (len < 20 || len > 70) score -= 10;
      if (hasEmoji) score += 5;
      if (hasPowerWords) score += 15;
      if (hasQuestion) score += 10;
      score = Math.max(10, Math.min(100, score));
      const panel = document.getElementById('slt-results');
      if (panel) {
        panel.querySelector('#slt-score').textContent = score;
        panel.querySelector('#slt-grade').textContent =
          score >= 80 ? '🟢 Excellent' : score >= 60 ? '🟡 Good' : '🔴 Needs work';
        panel.querySelector('#slt-length').textContent = len + ' chars';
        panel.style.display = 'block';
        panel.classList.add('animate-fade-up');
      }
    });
  }

  // ── Newsletter form submissions ──
  document.querySelectorAll('.nl-submit').forEach(btn => {
    btn.addEventListener('click', function () {
      const form = this.closest('.nl-form-wrap');
      const input = form?.querySelector('input[type=email]');
      if (input && input.value.includes('@')) {
        const original = this.textContent;
        this.textContent = '✓ You\'re in!';
        this.style.background = 'var(--green)';
        input.value = '';
        setTimeout(() => {
          this.textContent = original;
          this.style.background = '';
        }, 3500);
      } else if (input) {
        input.style.borderColor = 'var(--red)';
        input.focus();
        setTimeout(() => input.style.borderColor = '', 1500);
      }
    });
  });

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
