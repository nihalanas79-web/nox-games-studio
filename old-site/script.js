(() => {
  const search = document.querySelector('#gameSearch');
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.game-card')];
  const resultCount = document.querySelector('#resultCount');
  const noResults = document.querySelector('#noResults');
  const clearFilters = document.querySelector('#clearFilters');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');

  let activeCategory = 'all';

  function updateGames() {
    if (!cards.length) return;
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = (card.dataset.category || '').toLocaleLowerCase().split(/\s+/);
      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesQuery = card.textContent.toLocaleLowerCase().includes(query);
      const visible = matchesCategory && matchesQuery;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    resultCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'game' : 'games'}`;
    noResults.hidden = visibleCount !== 0;
  }

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      filters.forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle('active', selected);
        filter.setAttribute('aria-pressed', String(selected));
      });
      updateGames();
    });
  });

  search?.addEventListener('input', updateGames);
  clearFilters?.addEventListener('click', () => {
    search.value = '';
    activeCategory = 'all';
    filters.forEach((filter) => {
      const selected = filter.dataset.category === 'all';
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    updateGames();
    search.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      search?.focus();
    }
    if (event.key === 'Escape' && document.activeElement === search) search.blur();
  });

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  }));
  updateGames();
})();
