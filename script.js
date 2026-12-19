/* ==================== Stride — Vanilla JS ==================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  lucide.createIcons();

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  themeToggle.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    const icon = themeToggle.querySelector('i');
    icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    lucide.createIcons();
    localStorage.setItem('stride-theme', isDark ? 'dark' : 'light');
  });

  // Restore saved theme
  const savedTheme = localStorage.getItem('stride-theme');
  if (savedTheme === 'light') {
    html.classList.remove('dark');
    const icon = themeToggle.querySelector('i');
    icon.setAttribute('data-lucide', 'moon');
    lucide.createIcons();
  }

  /* ---------- Mobile menu ---------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeMobileMenu = document.getElementById('closeMobileMenu');
  const mobileMenu = document.getElementById('mobileMenu');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('-translate-x-full');
  });
  closeMobileMenu.addEventListener('click', () => {
    mobileMenu.classList.add('-translate-x-full');
  });

  // Close mobile menu when clicking a link
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('-translate-x-full');
    });
  });

  /* ---------- Cart & wishlist badges ---------- */
  const cartBadge = document.getElementById('cartBadge');
  const wishlistBadge = document.getElementById('wishlistBadge');
  let cartCount = parseInt(cartBadge.textContent, 10) || 0;
  let wishlistCount = parseInt(wishlistBadge.textContent, 10) || 0;

  const updateCartBadge = () => {
    cartBadge.textContent = cartCount;
    cartBadge.style.transform = 'scale(1.2)';
    setTimeout(() => (cartBadge.style.transform = 'scale(1)'), 150);
  };

  const updateWishlistBadge = () => {
    wishlistBadge.textContent = wishlistCount;
  };

  // Add to cart buttons (delegated)
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (btn) {
      e.preventDefault();
      cartCount++;
      updateCartBadge();
      const original = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Added';
      btn.classList.add('bg-stride-orange', 'text-white');
      lucide.createIcons();
      setTimeout(() => {
        btn.innerHTML = original;
        btn.classList.remove('bg-stride-orange', 'text-white');
        lucide.createIcons();
      }, 1200);
    }

    // Wishlist heart toggle
    const heart = e.target.closest('[data-wishlist]');
    if (heart) {
      e.preventDefault();
      const icon = heart.querySelector('i');
      const isFilled = heart.classList.toggle('text-stride-orange');
      if (isFilled) {
        wishlistCount++;
        icon.setAttribute('data-lucide', 'heart');
      } else {
        wishlistCount = Math.max(0, wishlistCount - 1);
        icon.setAttribute('data-lucide', 'heart-off');
      }
      lucide.createIcons();
      updateWishlistBadge();
    }
  });

  /* ---------- Product data ---------- */
  const featuredProducts = [
    {
      id: 1,
      name: 'Velocity Runner Pro',
      price: 179,
      oldPrice: 219,
      category: 'Running',
      rating: 4.9,
      sizes: 12,
      badges: [{ text: '-18%', color: 'bg-red-600' }, { text: 'BESTSELLER', color: 'bg-stride-orange' }],
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1595950653106-6c9ebd644d3a?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1608234900531-e4e671f8c6c4?w=500&q=80&fit=crop',
      ],
      colors: ['#FF5A00', '#1E293B', '#FBBF24'],
    },
    {
      id: 2,
      name: 'Streetwise Classic',
      price: 129,
      oldPrice: null,
      category: 'Sneakers',
      rating: 4.8,
      sizes: 10,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1608234900531-e4e671f8c6c4?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1596684880299-b07b3671e7ff?w=500&q=80&fit=crop',
      ],
      colors: ['#FFFFFF', '#0B0E14', '#FF5A00'],
    },
    {
      id: 3,
      name: 'Court Dominator X',
      price: 199,
      oldPrice: null,
      category: 'Basketball',
      rating: 4.9,
      sizes: 11,
      badges: [],
      image: 'https://images.unsplash.com/photo-1575107159837-a51e6409c1b4?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1608263997591-622d105b137c?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
      ],
      colors: ['#FF5A00', '#FFFFFF', '#1E293B'],
    },
    {
      id: 4,
      name: 'Trail Blazer GTX',
      price: 189,
      oldPrice: 229,
      category: 'Boots',
      rating: 4.7,
      sizes: 9,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1606107556188-74b889e4e069?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1596684880299-b07b3671e7ff?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
      ],
      colors: ['#334155', '#FF5A00', '#FFFFFF'],
    },
    {
      id: 5,
      name: 'Marathon Elite',
      price: 249,
      oldPrice: null,
      category: 'Running',
      rating: 5.0,
      sizes: 13,
      badges: [],
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1608234900531-e4e671f8c6c4?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1575107159837-a51e6409c1b4?w=500&q=80&fit=crop',
      ],
      colors: ['#FF5A00', '#FFFFFF', '#111827'],
    },
    {
      id: 6,
      name: 'Cloud 9 Recovery',
      price: 59,
      oldPrice: null,
      category: 'Casual',
      rating: 4.6,
      sizes: 8,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1572569511254-d84f8909c5f2?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1596684880299-b07b3671e7ff?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1606107556188-74b889e4e069?w=500&q=80&fit=crop',
      ],
      colors: ['#FFFFFF', '#FF5A00', '#059669'],
    },
    {
      id: 7,
      name: 'Court Legacy Low',
      price: 99,
      oldPrice: null,
      category: 'Sneakers',
      rating: 4.8,
      sizes: 10,
      badges: [],
      image: 'https://images.unsplash.com/photo-1608263997591-622d105b137c?w=500&q=80&fit=crop',
      altImages: [
        'https://images.unsplash.com/photo-1595950653106-6c9ebd644d3a?w=500&q=80&fit=crop',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
      ],
      colors: ['#FFFFFF', '#1E293B', '#FF5A00'],
    },
  ];

  const newArrivals = [
    {
      id: 101,
      name: 'Court Dominator X',
      price: 199,
      oldPrice: null,
      category: 'Basketball',
      rating: 4.9,
      sizes: 11,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1575107159837-a51e6409c1b4?w=500&q=80&fit=crop',
      altImages: [],
      colors: ['#FF5A00', '#FFFFFF'],
    },
    {
      id: 102,
      name: 'Summer Slide Sport',
      price: 49,
      oldPrice: null,
      category: 'Sandals',
      rating: 4.5,
      sizes: 7,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80&fit=crop',
      altImages: [],
      colors: ['#FFFFFF', '#FF5A00'],
    },
    {
      id: 103,
      name: 'Marathon Elite',
      price: 249,
      oldPrice: null,
      category: 'Running',
      rating: 5.0,
      sizes: 13,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop',
      altImages: [],
      colors: ['#FF5A00', '#FFFFFF'],
    },
    {
      id: 104,
      name: 'Cloud 9 Recovery',
      price: 59,
      oldPrice: null,
      category: 'Casual',
      rating: 4.6,
      sizes: 8,
      badges: [{ text: 'NEW', color: 'bg-[#166534]' }],
      image: 'https://images.unsplash.com/photo-1572569511254-d84f8909c5f2?w=500&q=80&fit=crop',
      altImages: [],
      colors: ['#FFFFFF', '#059669'],
    },
  ];

  /* ---------- Render product card ---------- */
  const renderProductCard = (p) => {
    const starsFull = Math.floor(p.rating);
    const starsHtml = Array.from({ length: 5 })
      .map(
        (_, i) =>
          `<i data-lucide="star" class="w-3.5 h-3.5 ${i < starsFull ? 'star-fill' : 'star-empty'}"></i>`
      )
      .join('');

    const badgesHtml = p.badges
      .map(
        (b) =>
          `<span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${b.color} text-white">${b.text}</span>`
      )
      .join('');

    const oldPriceHtml = p.oldPrice
      ? `<span class="text-xs text-gray-500 line-through">$${p.oldPrice}</span>`
      : '';

    const swatchesHtml = p.colors
      .map(
        (color, idx) =>
          `<button type="button" class="swatch w-5 h-5 rounded-full border border-white/10 ${idx === 0 ? 'ring-2 ring-stride-orange' : ''}" style="background-color:${color}" data-color="${color}" data-img="${p.altImages[idx] || p.image}" aria-label="Color ${idx + 1}"></button>`
      )
      .join('');

    return `
      <article class="product-card group bg-stride-card border border-white/10 rounded-2xl overflow-hidden hover:border-stride-orange/50 transition-all duration-300 flex flex-col">
        <div class="relative h-64 overflow-hidden">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover product-img" data-main-img />
          <div class="absolute top-3 left-3 flex flex-col gap-2">
            ${badgesHtml}
          </div>
          <div class="absolute top-3 right-3 flex items-center gap-1">
            ${starsHtml}
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <div class="flex justify-between items-start mb-2">
            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">${p.category}</span>
            <button type="button" data-wishlist class="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:text-stride-orange hover:bg-stride-orange/20 transition-all">
              <i data-lucide="heart" class="w-4 h-4"></i>
            </button>
          </div>
          <h3 class="text-base font-bold text-white mb-1 line-clamp-1">${p.name}</h3>
          <div class="flex items-baseline gap-2 mb-3">
            <span class="text-lg font-bold text-white">$${p.price}</span>
            ${oldPriceHtml}
          </div>
          <div class="flex gap-2 mb-3 auto-mt">${swatchesHtml}</div>
          <p class="text-xs text-gray-500 mb-auto">${p.sizes} sizes available</p>
          <button type="button" data-add-to-cart class="w-full py-3 bg-transparent border border-white/10 text-white text-sm font-bold rounded-xl hover:bg-white/5 hover:border-white transition-all flex items-center justify-center gap-2">
            Add to Cart <i data-lucide="plus" class="w-4 h-4"></i>
          </button>
        </div>
      </article>
    `;
  };

  /* ---------- Render grids ---------- */
  const featuredGrid = document.getElementById('featuredGrid');
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');

  if (featuredGrid) {
    featuredGrid.innerHTML = featuredProducts.map(renderProductCard).join('');
  }
  if (newArrivalsGrid) {
    newArrivalsGrid.innerHTML = newArrivals.map(renderProductCard).join('');
  }

  // Re-init icons for dynamically added content
  lucide.createIcons();

  /* ---------- Color swatch interaction ---------- */
  document.body.addEventListener('click', (e) => {
    const swatch = e.target.closest('.swatch');
    if (!swatch) return;
    e.preventDefault();

    const card = swatch.closest('.product-card');
    const img = card.querySelector('[data-main-img]');

    // Visual feedback
    card.querySelectorAll('.swatch').forEach((s) => {
      s.classList.remove('ring-2', 'ring-stride-orange');
    });
    swatch.classList.add('ring-2', 'ring-stride-orange');

    // Animate image swap
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = swatch.dataset.img;
      img.style.opacity = '1';
    }, 150);
  });

  /* ---------- Form validation: CTA ---------- */
  const ctaForm = document.getElementById('ctaForm');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('ctaEmail').value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        alert('Please enter your email address.');
        return;
      }
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      alert(`Thanks for joining the Stride Club, ${email}! Your 15% off code is on the way.`);
      ctaForm.reset();
    });
  }

  /* ---------- Form validation: Footer newsletter ---------- */
  const footerForm = document.getElementById('footerForm');
  if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('footerEmail').value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        alert('Please enter your email address.');
        return;
      }
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      alert(`You're subscribed, ${email}! Expect early access to new drops.`);
      footerForm.reset();
    });
  }

  /* ---------- Smooth anchor scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});
