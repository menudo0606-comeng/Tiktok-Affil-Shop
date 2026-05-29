// =============================================
// homepage.js — ShopEase User Homepage
// Handles: product rendering, search filtering,
//          and custom external market linking
// =============================================

// =============================================
// 1. PRODUCT DATA (12 Items with Prices)
// =============================================
const products = [
  {
    id: 1,
    name: "Infinix Smart 20",
    price: "₱4,999.00",
    description: "Please visit our official shop link for more technical specifications and full details.", 
    shopUrl: "https://ph.shp.ee/Fh3naNTZ", 
    image: "https://down-ph.img.susercontent.com/file/ph-11134207-81ztq-mkm5b7r69iio56@resize_w450_nl.webp",
    badge: "Sale",
    badgeType: "badge-sale"
  },
  {
    id: 2,
    name: "Running Sneakers — Men's",
    price: "₱1,250.00",
    description: "Lightweight mesh upper with cushioned sole, perfect for daily runs and intense workouts.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    badge: "New",
    badgeType: ""
  },
  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    price: "₱450.00",
    description: "Keeps drinks cold 24hrs, hot 12hrs. Leak-proof & BPA-free double-walled insulation. 750ml.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    badge: null,
    badgeType: ""
  },
  {
    id: 4,
    name: "Minimalist Leather Wallet",
    price: "₱350.00",
    description: "Slim bifold design structured with genuine top-grain leather, holds up to 8 essential cards.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
    badge: "Sale",
    badgeType: "badge-sale"
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    price: "₱899.00",
    description: "360° deep surround sound signature, waterproof IPX7 rating with an optimized 12-hour playtime.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    badge: "New",
    badgeType: ""
  },
  {
    id: 6,
    name: "Ceramic Pour-Over Coffee Set",
    price: "₱680.00",
    description: "Handcrafted minimalist ceramic dripper complete with a matching custom artisanal mug unit.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    badge: null,
    badgeType: ""
  },
  {
    id: 7,
    name: "Mechanical Keyboard — TKL",
    price: "₱1,750.00",
    description: "Compact space-saving tenkeyless layout layout features vivid RGB backlighting and clicky blue switches.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=400&fit=crop",
    badge: "Sale",
    badgeType: "badge-sale"
  },
  {
    id: 8,
    name: "Linen Tote Bag — Natural",
    price: "₱220.00",
    description: "Eco-friendly, highly durable woven linen material. Perfect for grocery market runs or everyday daily carry.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop",
    badge: "New",
    badgeType: ""
  },
  {
    id: 9,
    name: "Ergonomic Wireless Mouse",
    price: "₱540.00",
    description: "Contoured ergonomic profile with adjustable DPI settings and silent clicks for fluid workflow execution.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=400&fit=crop",
    badge: null,
    badgeType: ""
  },
  {
    id: 10,
    name: "Minimalist Desk Pad",
    price: "₱399.00",
    description: "Premium smooth felt surface provides comprehensive desk protection while enhancing precise optic tracking.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=400&h=400&fit=crop",
    badge: "Hot",
    badgeType: "badge-sale"
  },
  {
    id: 11,
    name: "Smart Fitness Watch",
    price: "₱1,150.00",
    description: "Real-time health activity mapping tracking, sleep pattern diagnostics, and instant smart device synchronization.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop",
    badge: "New",
    badgeType: ""
  },
  {
    id: 12,
    name: "Adjustable Desktop Stand",
    price: "₱299.00",
    description: "Heavy-duty aluminum build offers customizable reading viewing heights for smartphones and tablets.",
    shopUrl: "https://shopee.ph",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&h=400&fit=crop",
    badge: null,
    badgeType: ""
  }
];

// =============================================
// 2. GRAB DOM ELEMENTS
// =============================================
const productsGrid    = document.getElementById('productsGrid');
const productCount    = document.getElementById('productCount');
const noResults       = document.getElementById('noResults');
const searchInput     = document.getElementById('searchInput');
const searchClear     = document.getElementById('searchClear');
const profileBtn      = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');

// =============================================
// 3. RENDER PRODUCTS (With Added Price Tag Markup)
// =============================================
function renderProducts(productList) {
  productsGrid.innerHTML = '';
  productCount.textContent = `Showing ${productList.length} product${productList.length !== 1 ? 's' : ''}`;

  if (productList.length === 0) {
    noResults.style.display = 'block';
    return;
  } else {
    noResults.style.display = 'none';
  }

  productList.forEach(function (product, index) {
    const badgeHTML = product.badge
      ? `<span class="card-badge ${product.badgeType}">${product.badge}</span>`
      : '';

    const cardHTML = `
      <article class="product-card" style="animation-delay: ${index * 60}ms;">
        <div class="card-image-wrapper">
          <img class="card-image" src="${product.image}" alt="${product.name}" loading="lazy" />
          ${badgeHTML}
        </div>
        <div class="card-body">
          <h3 class="card-name">${product.name}</h3>
          <p class="card-desc">${product.description}</p>
          <div class="card-price">${product.price}</div>
        </div>
        <div class="card-actions">
          <button class="card-btn btn-buynow" onclick="handleBuyNow('${product.shopUrl}')">
            Buy Now
          </button>
        </div>
      </article>
    `;
    productsGrid.innerHTML += cardHTML;
  });
}

// Keep sections 4, 5, 6, and 7 below this exactly the same as your original script!
// =============================================
// 4. NAVIGATION HANDLER
// =============================================
window.handleBuyNow = function(url) {
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

// =============================================
// 5. SEARCH LOGIC
// =============================================
searchInput.addEventListener('input', function () {
  const query = searchInput.value.trim().toLowerCase();
  searchClear.style.display = query.length > 0 ? 'block' : 'none';

  const filtered = products.filter(function (product) {
    return (
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });
  renderProducts(filtered);
});

searchClear.addEventListener('click', function () {
  searchInput.value = '';
  searchClear.style.display = 'none';
  searchInput.focus();
  renderProducts(products);
});

// =============================================
// 6. PROFILE MENU INTERACTION
// =============================================
profileBtn.addEventListener('click', function (event) {
  profileDropdown.classList.toggle('open');
  event.stopPropagation();
});

document.addEventListener('click', function (event) {
  if (!profileDropdown.contains(event.target) && event.target !== profileBtn) {
    profileDropdown.classList.remove('open');
  }
});

// =============================================
// 7. INITIALIZE
// =============================================
renderProducts(products);

// =============================================
// 8. AUTOMATED HERO BANNER SLIDER LOGIC
// =============================================
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slider .slide');
  let currentSlideIndex = 0;
  const slideIntervalTime = 4000; // Change image every 4 seconds

  // Guard clause to prevent script errors if slider DOM element doesn't exist
  if (slides.length === 0) return;

  setInterval(function() {
    // 1. Remove active state from current visible slide
    slides[currentSlideIndex].classList.remove('active');
    
    // 2. Increment pointer index securely (loops back to zero smoothly)
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    
    // 3. Mount active animation visibility status to targeted slide 
    slides[currentSlideIndex].classList.add('active');
  }, slideIntervalTime);
}

// Fire slider process initialization
initHeroSlider();