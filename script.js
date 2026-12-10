/* =========================================================
   ECOCYCLE MARKETPLACE - VANILLA JAVASCRIPT
   Includes Homepage, Shop Page & Dedicated Cart Page
   Safe for direct file:// execution in modern browsers
   ========================================================= */

const HOME_PRODUCTS = [
  {
    id: 1,
    name: "Vintage Oversized Tee",
    price: 25.0,
    rating: 4.8,
    reviews: 124,
    co2Saved: 1.2,
    category: "Clothing",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Casual Hoodie",
    price: 28.0,
    rating: 4.4,
    reviews: 19,
    co2Saved: 2.8,
    category: "Clothing",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Second-hand Tablet",
    price: 180.0,
    rating: 4.4,
    reviews: 17,
    co2Saved: 25.0,
    category: "Electronics",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Atomic Habits",
    price: 25.0,
    rating: 4.9,
    reviews: 85,
    co2Saved: 1.2,
    category: "Books",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "USB Desk Lamp",
    price: 20.0,
    rating: 4.4,
    reviews: 20,
    co2Saved: 2.8,
    category: "Electronics",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Canvas Tote Bag",
    price: 12.0,
    rating: 4.8,
    reviews: 45,
    co2Saved: 1.5,
    category: "Accessories",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Office Chair",
    price: 90.0,
    rating: 4.5,
    reviews: 31,
    co2Saved: 15.0,
    category: "Furniture",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Storage Cabinet",
    price: 100.0,
    rating: 4.8,
    reviews: 25,
    co2Saved: 16.0,
    category: "Furniture",
    condition: "Fair",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80"
  }
];

const SHOP_PRODUCTS = [
  {
    id: 101,
    name: "Vintage Plaid Skirt",
    price: 22.0,
    rating: 4.8,
    reviews: 63,
    co2Saved: 1.6,
    category: "Clothing",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    name: "Gaming Headset",
    price: 65.0,
    rating: 4.7,
    reviews: 42,
    co2Saved: 5.4,
    category: "Electronics",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 103,
    name: "Floral Dress",
    price: 25.0,
    rating: 4.5,
    reviews: 32,
    co2Saved: 1.8,
    category: "Clothing",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 104,
    name: "Minimalist Bookshelf",
    price: 85.0,
    rating: 4.8,
    reviews: 27,
    co2Saved: 12.0,
    category: "Furniture",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 105,
    name: "Yoga Mat",
    price: 20.0,
    rating: 4.6,
    reviews: 33,
    co2Saved: 2.0,
    category: "Others",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 106,
    name: "Wall Clock",
    price: 12.0,
    rating: 4.4,
    reviews: 15,
    co2Saved: 1.0,
    category: "Furniture",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 107,
    name: "Vintage Sunglasses",
    price: 15.0,
    rating: 4.7,
    reviews: 34,
    co2Saved: 0.9,
    category: "Accessories",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 108,
    name: "Leather Wallet",
    price: 18.0,
    rating: 4.6,
    reviews: 29,
    co2Saved: 1.3,
    category: "Accessories",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 109,
    name: "The Alchemist",
    price: 15.0,
    rating: 4.7,
    reviews: 47,
    co2Saved: 0.8,
    category: "Books",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 110,
    name: "Vintage Denim Jacket",
    price: 35.0,
    rating: 4.7,
    reviews: 56,
    co2Saved: 2.5,
    category: "Clothing",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 111,
    name: "English Grammer in Use",
    price: 18.0,
    rating: 4.6,
    reviews: 31,
    co2Saved: 0.9,
    category: "Books",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 112,
    name: "Plain Pot Set",
    price: 15.0,
    rating: 4.9,
    reviews: 37,
    co2Saved: 1.6,
    category: "Others",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=600&q=80"
  }
];

function safeStorageGet(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch (err) {
    return fallbackValue;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    // Ignore storage restrictions on file://
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function getAllProducts() {
  const custom = safeStorageGet("ecocycle_custom_products", []);
  const combined = SHOP_PRODUCTS.concat(HOME_PRODUCTS);
  return Array.isArray(custom) ? combined.concat(custom) : combined;
}

let cart = safeStorageGet("ecocycle_cart", []);
if (!Array.isArray(cart)) {
  cart = [];
}

let toastTimerId = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
  }
  toastTimerId = window.setTimeout(function () {
    toast.classList.remove("show");
  }, 2400);
}

function createProductCardHTML(product) {
  const safePrice = Number(product.price || 0).toFixed(2);
  const safeRating = Number(product.rating || 0).toFixed(1);
  const safeReviews = Number(product.reviews || 0);
  const safeCo2 = Number(product.co2Saved || 0);

  return [
    '<article class="product-card">',
    '  <div class="product-img-wrap">',
    '    <img src="' + product.image + '" alt="' + product.name + '" loading="lazy" />',
    "  </div>",
    '  <div class="product-body">',
    '    <div class="product-top-row">',
    "      <div>",
    '        <h3 class="product-title">' + product.name + "</h3>",
    '        <p class="product-price">RM' + safePrice + "</p>",
    "      </div>",
    '      <span class="product-rating" aria-label="Rated ' + safeRating + " out of 5 from " + safeReviews + ' reviews">',
    '        <span class="star-icon">★</span> ' + safeRating + " (" + safeReviews + " reviews)",
    "      </span>",
    "    </div>",
    '    <div class="product-bottom-row">',
    '      <span class="co2-badge">',
    '        <i data-lucide="leaf"></i>',
    "        CO₂ Saved: " + safeCo2 + " kg",
    "      </span>",
    '      <button type="button" class="btn-add-cart" data-add-id="' + product.id + '">',
    "        Add to Cart",
    "      </button>",
    "    </div>",
    "  </div>",
    "</article>"
  ].join("");
}

function addToCart(productId) {
  const products = getAllProducts();
  const product = products.find(function (item) {
    return item.id === Number(productId);
  });
  if (!product) return;

  const existing = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      co2Saved: Number(product.co2Saved),
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  showToast('Added "' + product.name + '" to cart');
}

function setCartItemQty(productId, newQty) {
  const idx = cart.findIndex(function (item) {
    return item.id === Number(productId);
  });
  if (idx === -1) return;

  const parsed = Number(newQty);
  if (isNaN(parsed) || parsed <= 0) {
    cart.splice(idx, 1);
  } else {
    cart[idx].qty = parsed;
  }
  saveCart();
}

function removeCartItem(productId) {
  cart = cart.filter(function (item) {
    return item.id !== Number(productId);
  });
  saveCart();
}

function changeCartQty(productId, delta) {
  const idx = cart.findIndex(function (item) {
    return item.id === Number(productId);
  });
  if (idx === -1) return;

  setCartItemQty(productId, Number(cart[idx].qty || 0) + Number(delta));
}

function calculateDeliveryFee(subtotal) {
  if (subtotal <= 0) return 0;
  return subtotal >= 100 ? 0 : 5.0;
}

function saveCart() {
  safeStorageSet("ecocycle_cart", cart);
  updateCartUI();
  if (document.body.dataset.page === "cart") {
    renderCartPage();
  }
}

function renderCartPage() {
  const listEl = document.getElementById("cartPageItemsList");
  const subtotalEl = document.getElementById("summarySubtotal");
  const deliveryEl = document.getElementById("summaryDelivery");
  const totalEl = document.getElementById("summaryTotal");
  const co2El = document.getElementById("summaryTotalCo2");

  const subtotal = cart.reduce(function (sum, item) {
    return sum + Number(item.price || 0) * Number(item.qty || 0);
  }, 0);

  const totalCo2 = cart.reduce(function (sum, item) {
    return sum + Number(item.co2Saved || 0) * Number(item.qty || 0);
  }, 0);

  const deliveryFee = calculateDeliveryFee(subtotal);
  const grandTotal = subtotal + deliveryFee;

  if (subtotalEl) subtotalEl.textContent = "RM" + subtotal.toFixed(2);
  if (deliveryEl) {
    deliveryEl.textContent = subtotal > 0 && deliveryFee === 0 ? "FREE" : "RM" + deliveryFee.toFixed(2);
  }
  if (totalEl) totalEl.textContent = "RM" + grandTotal.toFixed(2);
  if (co2El) co2El.textContent = totalCo2.toFixed(1) + " kg";

  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = [
      '<div class="empty-cart-box">',
      "  <p>Your cart is currently empty.</p>",
      '  <a href="shop.html" class="btn btn-black">Explore Products</a>',
      "</div>"
    ].join("");
    return;
  }

  listEl.innerHTML = cart
    .map(function (item) {
      const currentQty = Math.max(1, Number(item.qty || 1));
      const maxOption = Math.max(10, currentQty + 2);
      const options = [];
      for (let q = 1; q <= maxOption; q += 1) {
        const selectedAttr = q === currentQty ? " selected" : "";
        options.push('<option value="' + q + '"' + selectedAttr + ">" + q + "</option>");
      }

      return [
        '<article class="cart-line-card">',
        '  <button type="button" class="cart-line-remove" data-remove-id="' + item.id + '" aria-label="Remove ' + item.name + '">✕</button>',
        '  <img class="cart-line-img" src="' + item.image + '" alt="' + item.name + '" />',
        '  <div class="cart-line-details">',
        '    <h2 class="cart-line-title">' + item.name + "</h2>",
        '    <div class="cart-line-qty-row">',
        '      <label for="qtySelect-' + item.id + '">Quantity:</label>',
        '      <select id="qtySelect-' + item.id + '" class="cart-line-select" data-select-qty-id="' + item.id + '">',
        options.join(""),
        "      </select>",
        "    </div>",
        "  </div>",
        '  <p class="cart-line-price">RM' + Number(item.price || 0).toFixed(2) + "</p>",
        "</article>"
      ].join("");
    })
    .join("");
}

function updateCartUI() {
  const badge = document.getElementById("cartBadge");
  const list = document.getElementById("cartItemsList");
  const subtotalEl = document.getElementById("cartSubtotal");
  const co2El = document.getElementById("cartTotalCo2");
  const progressText = document.getElementById("shippingProgressText");
  const progressBar = document.getElementById("shippingProgressBar");

  const totalItems = cart.reduce(function (sum, item) {
    return sum + Number(item.qty || 0);
  }, 0);

  const subtotal = cart.reduce(function (sum, item) {
    return sum + Number(item.price || 0) * Number(item.qty || 0);
  }, 0);

  const totalCo2 = cart.reduce(function (sum, item) {
    return sum + Number(item.co2Saved || 0) * Number(item.qty || 0);
  }, 0);

  if (badge) badge.textContent = String(totalItems);
  if (subtotalEl) subtotalEl.textContent = "RM" + subtotal.toFixed(2);
  if (co2El) co2El.textContent = totalCo2.toFixed(1) + " kg";

  if (progressText && progressBar) {
    const target = 100;
    const pct = Math.min(100, (subtotal / target) * 100);
    progressBar.style.width = pct + "%";
    if (subtotal >= target) {
      progressText.innerHTML = "<strong>You unlocked FREE eco-friendly shipping!</strong>";
    } else {
      const remaining = (target - subtotal).toFixed(2);
      progressText.innerHTML = "Add <strong>RM" + remaining + "</strong> more for FREE shipping!";
    }
  }

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '<p class="muted-text" style="text-align:center; padding: 32px 0;">Your cart is empty. Start exploring pre-loved treasures!</p>';
    return;
  }

  list.innerHTML = cart
    .map(function (item) {
      const lineCo2 = (Number(item.co2Saved || 0) * Number(item.qty || 0)).toFixed(1);
      const unitPrice = Number(item.price || 0).toFixed(2);
      return [
        '<div class="cart-item">',
        '  <img src="' + item.image + '" alt="' + item.name + '" />',
        '  <div class="cart-item-info">',
        "    <h4>" + item.name + "</h4>",
        '    <p class="cart-item-meta">RM' + unitPrice + " · CO₂ Saved: " + lineCo2 + " kg</p>",
        '    <div class="qty-controls">',
        '      <button type="button" class="qty-btn" data-qty-id="' + item.id + '" data-delta="-1" aria-label="Decrease quantity">-</button>',
        "      <span>" + item.qty + "</span>",
        '      <button type="button" class="qty-btn" data-qty-id="' + item.id + '" data-delta="1" aria-label="Increase quantity">+</button>',
        "    </div>",
        "  </div>",
        "</div>"
      ].join("");
    })
    .join("");
}

function initCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  const openBtn = document.getElementById("openCartBtn");
  const closeBtn = document.getElementById("closeCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const pageCheckoutBtn = document.getElementById("pageCheckoutBtn");

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = false;
    backdrop.hidden = false;
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
  }

  if (openBtn && drawer) {
    openBtn.addEventListener("click", openDrawer);
  }
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  function handleCheckout() {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    cart = [];
    saveCart();
    closeDrawer();
    showToast("Order placed! Thank you for shopping sustainably.");
  }

  if (checkoutBtn) checkoutBtn.addEventListener("click", handleCheckout);
  if (pageCheckoutBtn) pageCheckoutBtn.addEventListener("click", handleCheckout);

  document.addEventListener("click", function (event) {
    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
      return;
    }

    const qtyBtn = event.target.closest("[data-qty-id]");
    if (qtyBtn) {
      changeCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
      return;
    }

    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeCartItem(removeBtn.dataset.removeId);
      showToast("Item removed from cart");
    }
  });

  document.addEventListener("change", function (event) {
    const selectEl = event.target.closest("[data-select-qty-id]");
    if (selectEl) {
      setCartItemQty(selectEl.dataset.selectQtyId, Number(selectEl.value));
    }
  });

  updateCartUI();
  if (document.body.dataset.page === "cart") {
    renderCartPage();
  }
}

function initAnnouncementBar() {
  const messages = [
    "Free shipping for orders above RM100!",
    "Support UN SDG 12 & 13: Every pre-loved item cuts carbon emissions.",
    "Students enjoy 0% listing fees when selling textbooks & dorm gear!"
  ];
  let index = 0;

  const textEl = document.getElementById("announcementText");
  const prevBtn = document.getElementById("prevAnnouncement");
  const nextBtn = document.getElementById("nextAnnouncement");
  if (!textEl) return;

  function renderAnnouncement() {
    const span = textEl.querySelector("span");
    if (span) span.textContent = messages[index];
  }

  function nextMsg() {
    index = (index + 1) % messages.length;
    renderAnnouncement();
  }

  function prevMsg() {
    index = (index - 1 + messages.length) % messages.length;
    renderAnnouncement();
  }

  if (nextBtn) nextBtn.addEventListener("click", nextMsg);
  if (prevBtn) prevBtn.addEventListener("click", prevMsg);
  window.setInterval(nextMsg, 4000);
}

function initNavbarControls() {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const searchForm = document.getElementById("navSearchForm");
  const searchInput = document.getElementById("navSearchInput");

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = searchInput.value.trim().toLowerCase();
      const page = document.body.dataset.page;

      if (page === "home") {
        const grid = document.getElementById("recommendGrid");
        if (!grid) return;

        const filtered = HOME_PRODUCTS.filter(function (item) {
          return (
            item.name.toLowerCase().indexOf(query) !== -1 ||
            item.category.toLowerCase().indexOf(query) !== -1
          );
        });

        if (filtered.length === 0) {
          grid.innerHTML = '<p class="empty-search-note">No matching products found for "' + query + '".</p>';
        } else {
          grid.innerHTML = filtered.map(createProductCardHTML).join("");
        }
        refreshIcons();
      } else if (page === "shop") {
        window.dispatchEvent(new Event("ecocycle:shop-filter"));
      }
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const query = searchInput.value.trim();
      if (document.body.dataset.page !== "shop") {
        window.location.href = "shop.html?q=" + encodeURIComponent(query);
      }
    });
  }
}

function initHomePage() {
  const grid = document.getElementById("recommendGrid");
  if (grid) {
    grid.innerHTML = HOME_PRODUCTS.slice(0, 8).map(createProductCardHTML).join("");
  }

  const slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  const dots = Array.prototype.slice.call(document.querySelectorAll(".hero-dot"));
  let currentSlide = 0;

  function goToSlide(targetIdx) {
    if (slides.length === 0) return;
    currentSlide = ((targetIdx % slides.length) + slides.length) % slides.length;
    slides.forEach(function (slide, idx) {
      slide.classList.toggle("active", idx === currentSlide);
    });
    dots.forEach(function (dot, idx) {
      const active = idx === currentSlide;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      goToSlide(Number(dot.dataset.slide || 0));
    });
  });

  if (slides.length > 1) {
    window.setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 5500);
  }

  const trigger = document.getElementById("chatbotTrigger");
  const popup = document.getElementById("chatbotPopup");
  const closeBtn = document.getElementById("closeChatbotBtn");
  const messagesBox = document.getElementById("chatbotMessages");

  const FAQ_ANSWERS = {
    shipping: {
      q: "How does shipping work?",
      a: "Orders above RM100 enjoy FREE eco-courier delivery across Malaysia! Below RM100, flat-rate shipping is RM5, or choose free campus pickup."
    },
    sell: {
      q: "How do I sell an item?",
      a: "Click 'Sell' in the top bar, upload a photo, set your RM price, and publish for free with 0% commission."
    },
    donate: {
      q: "How do I donate?",
      a: "Visit the 'Donate' page to schedule a doorstep pickup or campus drop-off for student welfare and partner NGOs."
    },
    co2: {
      q: "What does CO2 Saved mean?",
      a: "It estimates the carbon emissions prevented by reusing a pre-loved item instead of manufacturing a brand-new product (UN SDG 12 & 13)."
    }
  };

  if (trigger && popup) {
    trigger.addEventListener("click", function () {
      const willOpen = popup.hidden;
      popup.hidden = !willOpen;
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  }

  if (closeBtn && popup) {
    closeBtn.addEventListener("click", function () {
      popup.hidden = true;
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll(".preset-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const entry = FAQ_ANSWERS[btn.dataset.faq];
      if (!entry || !messagesBox) return;

      const userBubble = document.createElement("div");
      userBubble.className = "chat-msg user";
      userBubble.textContent = entry.q;

      const botBubble = document.createElement("div");
      botBubble.className = "chat-msg bot";
      botBubble.textContent = entry.a;

      messagesBox.appendChild(userBubble);
      messagesBox.appendChild(botBubble);
      messagesBox.scrollTop = messagesBox.scrollHeight;
    });
  });
}

function initShopPage() {
  const grid = document.getElementById("shopProductGrid");
  const clearAllBtn = document.getElementById("clearAllFiltersBtn");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const minPriceInput = document.getElementById("minPriceInput");
  const maxPriceInput = document.getElementById("maxPriceInput");
  const searchInput = document.getElementById("navSearchInput");

  if (!grid) return;

  let visibleLimit = 12;

  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get("category");
  const urlQuery = params.get("q");

  if (urlCategory) {
    const catCheckbox = document.querySelector('input[name="category"][value="' + urlCategory + '"]');
    if (catCheckbox) catCheckbox.checked = true;
  }

  if (urlQuery && searchInput) {
    searchInput.value = urlQuery;
  }

  function renderShopProducts() {
    const catalog = getAllProducts();

    const selectedCategories = Array.prototype.slice
      .call(document.querySelectorAll('input[name="category"]:checked'))
      .map(function (cb) {
        return cb.value;
      });

    const selectedStarBuckets = Array.prototype.slice
      .call(document.querySelectorAll('input[name="ratingStar"]:checked'))
      .map(function (cb) {
        return Number(cb.value);
      });

    const minPriceVal = minPriceInput && minPriceInput.value !== "" ? Number(minPriceInput.value) : null;
    const maxPriceVal = maxPriceInput && maxPriceInput.value !== "" ? Number(maxPriceInput.value) : null;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = catalog.filter(function (product) {
      const matchCategory =
        selectedCategories.length === 0 || selectedCategories.indexOf(product.category) !== -1;

      const matchMinPrice = minPriceVal === null || isNaN(minPriceVal) || product.price >= minPriceVal;
      const matchMaxPrice = maxPriceVal === null || isNaN(maxPriceVal) || product.price <= maxPriceVal;

      const roundedStars = Math.round(Number(product.rating || 0));
      const matchStars =
        selectedStarBuckets.length === 0 || selectedStarBuckets.indexOf(roundedStars) !== -1;

      const matchSearch =
        !query ||
        product.name.toLowerCase().indexOf(query) !== -1 ||
        product.category.toLowerCase().indexOf(query) !== -1;

      return matchCategory && matchMinPrice && matchMaxPrice && matchStars && matchSearch;
    });

    const itemsToShow = filtered.slice(0, visibleLimit);

    if (itemsToShow.length === 0) {
      grid.innerHTML = '<p class="empty-search-note">No products match your selected filters. Click "Clear all" to reset.</p>';
    } else {
      grid.innerHTML = itemsToShow.map(createProductCardHTML).join("");
    }

    if (loadMoreBtn) {
      loadMoreBtn.hidden = filtered.length <= visibleLimit;
    }

    refreshIcons();
  }

  document.querySelectorAll(".filters-box input").forEach(function (input) {
    input.addEventListener("input", function () {
      visibleLimit = 12;
      renderShopProducts();
    });
    input.addEventListener("change", function () {
      visibleLimit = 12;
      renderShopProducts();
    });
  });

  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", function () {
      document.querySelectorAll('.filters-box input[type="checkbox"]').forEach(function (cb) {
        cb.checked = false;
      });
      if (minPriceInput) minPriceInput.value = "";
      if (maxPriceInput) maxPriceInput.value = "";
      if (searchInput) searchInput.value = "";
      visibleLimit = 12;
      renderShopProducts();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      visibleLimit += 8;
      renderShopProducts();
    });
  }

  window.addEventListener("ecocycle:shop-filter", function () {
    visibleLimit = 12;
    renderShopProducts();
  });

  renderShopProducts();
}

document.addEventListener("DOMContentLoaded", function () {
  initAnnouncementBar();
  initNavbarControls();
  initCartDrawer();

  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "shop") initShopPage();

  refreshIcons();
});