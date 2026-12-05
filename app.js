const defaultSellers = [
  {
    business: "Highland Mist Estate",
    contact: "Elena Morales",
    location: "Huila, Colombia",
    crop: "Specialty Arabica Coffee (Washed)",
    quantity: "2,500 kg",
    price: "$11.50 / kg"
  },
  {
    business: "Nilgiri Leaf Garden",
    contact: "Aravind Menon",
    location: "Tamil Nadu, India",
    crop: "Orthodox Whole Leaf Tea",
    quantity: "1,200 kg",
    price: "$22.00 / kg"
  }
];

const defaultBuyers = [
  {
    business: "Timber & Steam Roasters",
    contact: "Marcus Vance",
    location: "Portland, USA",
    crop: "Green Arabica Coffee Beans",
    quantity: "10,000 kg / yr",
    price: "$10 - $14 / kg"
  },
  {
    business: "Botanica Tea Bar",
    contact: "Chloe Dupont",
    location: "Paris, France",
    crop: "Organic High-Grown Tea",
    quantity: "2,000 kg / yr",
    price: "$20 - $30 / kg"
  }
];

let sellers = JSON.parse(localStorage.getItem('coffee_hub_sellers')) || defaultSellers;
let buyers = JSON.parse(localStorage.getItem('coffee_hub_buyers')) || defaultBuyers;
let activeTab = 'sellers';

document.addEventListener('DOMContentLoaded', () => {
  const sellForm = document.getElementById('sell-form');
  const buyForm = document.getElementById('buy-form');
  const tabSellers = document.getElementById('tab-sellers');
  const tabBuyers = document.getElementById('tab-buyers');

  if (sellForm) {
    sellForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const entry = {
        business: document.getElementById('sell-business').value.trim(),
        contact: document.getElementById('sell-contact').value.trim(),
        location: document.getElementById('sell-location').value.trim(),
        crop: document.getElementById('sell-crop').value.trim(),
        quantity: document.getElementById('sell-qty').value.trim() + " kg",
        price: "$" + document.getElementById('sell-price').value.trim() + " / kg"
      };
      sellers.unshift(entry);
      localStorage.setItem('coffee_hub_sellers', JSON.stringify(sellers));
      sellForm.reset();
      showToast("Seller registered: " + entry.business);
      setTab('sellers');
    });
  }

  if (buyForm) {
    buyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const entry = {
        business: document.getElementById('buy-business').value.trim(),
        contact: document.getElementById('buy-contact').value.trim(),
        location: document.getElementById('buy-location').value.trim(),
        crop: document.getElementById('buy-crop').value.trim(),
        quantity: document.getElementById('buy-qty').value.trim() + " kg",
        price: document.getElementById('buy-price').value.trim()
      };
      buyers.unshift(entry);
      localStorage.setItem('coffee_hub_buyers', JSON.stringify(buyers));
      buyForm.reset();
      showToast("Buyer registered: " + entry.business);
      setTab('buyers');
    });
  }

  if (tabSellers && tabBuyers) {
    tabSellers.addEventListener('click', () => setTab('sellers'));
    tabBuyers.addEventListener('click', () => setTab('buyers'));
  }

  renderListings();
});

function setTab(tab) {
  activeTab = tab;
  const tabSellers = document.getElementById('tab-sellers');
  const tabBuyers = document.getElementById('tab-buyers');

  if (tab === 'sellers') {
    tabSellers.classList.add('active');
    tabBuyers.classList.remove('active');
  } else {
    tabBuyers.classList.add('active');
    tabSellers.classList.remove('active');
  }
  renderListings();
}

function renderListings() {
  const listEl = document.getElementById('listings-container');
  if (!listEl) return;

  const items = activeTab === 'sellers' ? sellers : buyers;
  const label = activeTab === 'sellers' ? 'Seller' : 'Buyer';

  listEl.innerHTML = items.map(item => `
    <div class="listing-item">
      <div>
        <span class="tag">${label}</span>
        <h3 style="font-size: 1.1rem;">${escapeHtml(item.business)}</h3>
        <div class="listing-meta">
          <strong>${escapeHtml(item.crop)}</strong> — ${escapeHtml(item.location)} (${escapeHtml(item.contact)})
        </div>
      </div>
      <div class="listing-price">
        <div>${escapeHtml(item.price)}</div>
        <div style="font-size: 0.8rem; font-weight: 500; color: var(--cocoa-muted);">${escapeHtml(item.quantity)}</div>
      </div>
    </div>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  const old = document.querySelector('.toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 3500);
}
