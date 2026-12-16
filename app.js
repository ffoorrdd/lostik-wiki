(function () {
  const buttons = document.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.panel');
  const validTabs = new Set(['rules', 'recommendations', 'features', 'commands']);

  function activateTab(tabId, updateHash) {
    if (!validTabs.has(tabId)) tabId = 'rules';
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === 'tab-' + tabId);
    });
    if (updateHash) {
      history.replaceState(null, '', '#' + tabId);
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab, true));
  });

  const initialHash = (location.hash || '').replace('#', '');
  activateTab(validTabs.has(initialHash) ? initialHash : 'rules', false);

  // Rule search filter
  const searchInput = document.getElementById('rule-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      document.querySelectorAll('.rule-card').forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = !q || text.includes(q) ? '' : 'none';
      });
      document.querySelectorAll('.section-block').forEach((sec) => {
        const visible = sec.querySelectorAll('.rule-card:not([style*="display: none"])').length;
        sec.style.display = visible > 0 ? '' : 'none';
      });
    });
  }

  // Copy IP
  const copyBtn = document.getElementById('copy-ip-btn');
  const ipText = document.getElementById('server-ip-text');
  if (copyBtn && ipText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(ipText.textContent.trim());
        const prev = copyBtn.textContent;
        copyBtn.textContent = 'Скопировано!';
        setTimeout(() => {
          copyBtn.textContent = prev;
        }, 1600);
      } catch {
        // Fallback ignored
      }
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('lostik-wiki-theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.setAttribute('data-theme', 'dark');
  }
  if (themeBtn) {
    const syncLabel = () => {
      themeBtn.textContent = root.getAttribute('data-theme') === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    };
    syncLabel();
    themeBtn.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('lostik-wiki-theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('lostik-wiki-theme', 'dark');
      }
      syncLabel();
    });
  }
})();
