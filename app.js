// Interaktivitas katalog Traveler Rental Car: pencarian, filter kategori & estimasi sewa
(function () {
  const searchInput = document.querySelector('.container-header input[type="text"]');
  const categorySelect = document.querySelector('.container-header select');
  const searchBtn = document.querySelector('.container-header .btn-blue');

  function showToast(msg) {
    let box = document.getElementById('rental-toast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'rental-toast';
      Object.assign(box.style, {
        position: 'fixed', bottom: '20px', right: '20px', zIndex: '9999',
        background: '#0F172A', color: '#FFFFFF', padding: '12px 18px',
        borderRadius: '10px', fontSize: '14px', boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
        maxWidth: '340px', lineHeight: '1.4'
      });
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.style.display = 'block';
    clearTimeout(window.__rentalToastTimer);
    window.__rentalToastTimer = setTimeout(() => { box.style.display = 'none'; }, 4000);
  }

  function runSearch() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const cat = (categorySelect ? categorySelect.value : '').trim().toLowerCase();
    const cards = Array.from(document.querySelectorAll('[class*="card"], [class*="item"], .kotak, .box'));
    let matched = 0;
    cards.forEach((el) => {
      const txt = (el.textContent || '').toLowerCase();
      if (!txt || txt.length > 600) return;
      const okQ = !q || txt.includes(q);
      const okC = !cat || cat.includes('semua') || cat.includes('pilih') || txt.includes(cat);
      if (okQ && okC) {
        el.style.opacity = '1';
        matched += 1;
      } else if (q || (cat && !cat.includes('semua') && !cat.includes('pilih'))) {
        el.style.opacity = '0.35';
      }
    });
    showToast(
      q || (cat && !cat.includes('semua'))
        ? `Pencarian diterapkan${q ? ` untuk "${q}"` : ''}${cat && !cat.includes('semua') ? ` (${cat.toUpperCase()})` : ''}.`
        : 'Menampilkan seluruh armada rental mobil.'
    );
  }

  if (searchBtn) searchBtn.addEventListener('click', (e) => { e.preventDefault(); runSearch(); });
  if (searchInput) searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runSearch(); } });
})();
