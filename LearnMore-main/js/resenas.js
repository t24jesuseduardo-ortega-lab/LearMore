// ===== RESEÑAS =====
let selectedStars = 0;
let reviews = JSON.parse(localStorage.getItem('learnmore-reviews') || '[]');

document.addEventListener('DOMContentLoaded', function () {

  const starBtns = Array.from(document.querySelectorAll('.star'));

  starBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      selectedStars = parseInt(this.dataset.val);
      updateStars(starBtns);
    });
    btn.addEventListener('mouseenter', function () {
      highlightStars(starBtns, parseInt(this.dataset.val));
    });
  });

  document.getElementById('starContainer')
    .addEventListener('mouseleave', function () {
      updateStars(starBtns);
    });

  document.getElementById('submitBtn')
    .addEventListener('click', function (e) {
      e.preventDefault();
      submitReview(starBtns);
    });

  renderReviews();
});

function highlightStars(btns, n) {
  btns.forEach(b => {
    const on = parseInt(b.dataset.val) <= n;
    b.textContent = on ? '★' : '☆';
    b.style.color = on ? '#BA7517' : '';
  });
}

function updateStars(btns) {
  btns.forEach(b => {
    const on = parseInt(b.dataset.val) <= selectedStars;
    b.textContent = on ? '★' : '☆';
    b.style.color = on ? '#BA7517' : '';
  });
}

function submitReview(starBtns) {
  const name    = document.getElementById('nameInput').value.trim();
  const comment = document.getElementById('commentInput').value.trim();
  const err     = document.getElementById('errorMsg');

  if (!name || !comment || !selectedStars) {
    err.style.display = 'block';
    return;
  }
  err.style.display = 'none';

  const review = {
    name,
    comment,
    stars: selectedStars,
    date: new Date().toLocaleDateString('es-MX', {
      year: 'numeric', month: 'long', day: 'numeric'
    })
  };

  reviews.unshift(review);
  localStorage.setItem('learnmore-reviews', JSON.stringify(reviews));

  document.getElementById('nameInput').value    = '';
  document.getElementById('commentInput').value = '';
  selectedStars = 0;
  updateStars(starBtns);
  renderReviews();
}

function starsHTML(n) {
  return Array.from({ length: 5 }, (_, i) =>
    `<span style="color:${i < n ? '#BA7517' : 'var(--muted)'};">${i < n ? '★' : '☆'}</span>`
  ).join('');
}

function renderReviews() {
  const list = document.getElementById('reviewsList');
  if (!list) return;

  if (!reviews.length) {
    list.innerHTML = '<p class="no-reviews">Aún no hay reseñas. ¡Sé el primero!</p>';
    return;
  }

  list.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar">${r.name.charAt(0).toUpperCase()}</div>
        <div class="review-meta">
          <strong>${r.name}</strong>
          <small>${r.date}</small>
        </div>
        <div class="review-stars">${starsHTML(r.stars)}</div>
      </div>
      <p class="review-comment">${r.comment}</p>
    </div>
  `).join('');
}