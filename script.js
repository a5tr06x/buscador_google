const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const luckyBtn = document.getElementById('lucky-btn');

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();

  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
});

luckyBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();

  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=I`;
  } else {
    window.location.href = 'https://doodles.google';
  }
});
