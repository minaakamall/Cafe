/* =============================================
   MENU PAGE — menu.js
   Filter tabs + scroll-to-section behavior
   ============================================= */

const filterBtns = document.querySelectorAll('.filter-btn');
const categorySections = document.querySelectorAll('.category-section');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (filter === 'all') {
      // Show all sections with a fade
      categorySections.forEach(section => {
        section.classList.remove('hidden');
        // Re-trigger reveal animation for cards inside
        section.querySelectorAll('.product-card').forEach((card, i) => {
          card.classList.remove('visible');
          card.style.transitionDelay = `${i * 60}ms`;
          setTimeout(() => card.classList.add('visible'), 50);
        });
      });
    } else {
      // Hide non-matching sections, show matching
      categorySections.forEach(section => {
        if (section.id === filter) {
          section.classList.remove('hidden');
          section.querySelectorAll('.product-card').forEach((card, i) => {
            card.classList.remove('visible');
            card.style.transitionDelay = `${i * 60}ms`;
            setTimeout(() => card.classList.add('visible'), 50);
          });
          // Smooth scroll to section
          setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        } else {
          section.classList.add('hidden');
        }
      });
    }
  });
});

// ── Add to order button micro-interaction ───
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const original = btn.textContent;
    btn.textContent = '✓';
    btn.style.background = 'var(--sage)';
    btn.style.color = 'white';
    btn.style.borderColor = 'var(--sage)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = '';
    }, 1200);
  });
});
