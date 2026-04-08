/* ═══════════════════════════════════════════════════════════
   DAR BAKERY — app.js
   Cart · Auth · Checkout · Geolocation · Products
═══════════════════════════════════════════════════════════ */

// ── State ────────────────────────────────────────────────────
const state = {
  cart: [],
  user: null,          // { phone }
  deliveryMethod: 'pickup',
  deliveryAllowed: false,
  customerLocation: null,
  currentFilter: 'all',
  productModalQty: 1,
  checkoutStep: 1,
  countdownTimer: null,
  otpPhone: '',
  generatedOTP: '1234'  // Demo — in production use a real SMS gateway
};

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadUserFromStorage();
  renderProducts('all');
  setupScrollHeader();
  updateCartUI();
  updateWhatsApp();
});

// ── Scroll header shadow ─────────────────────────────────────
function setupScrollHeader() {
  const h = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    h.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Smooth scroll helpers ─────────────────────────────────────
function smoothScroll(e, id) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function scrollToTop(e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ══════════════════════════════════════════════════════════════
//  PRODUCTS
// ══════════════════════════════════════════════════════════════
function renderProducts(filter) {
  const grid = document.getElementById('products-grid');
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => productCardHTML(p)).join('');
}

function productCardHTML(p) {
  const badge = p.badge
    ? `<span class="product-badge ${p.badge === 'new' ? 'new' : p.badge === 'hot' ? 'hot' : ''}">${p.badge}</span>`
    : '';
  return `
    <div class="product-card" onclick="openProductModal('${p.id}')">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${badge}
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">${p.price} <small>${BAKERY_CONFIG.currency}</small></div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart('${p.id}',1)" aria-label="أضف للسلة">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>`;
}

function filterProducts(cat, btn) {
  state.currentFilter = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

// ── Product Modal ──────────────────────────────────────────────
function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  state.productModalQty = 1;
  document.getElementById('product-modal-inner').innerHTML = productModalHTML(p);
  document.getElementById('product-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function productModalHTML(p) {
  const tags = (p.tags || []).map(t => `<span class="meta-tag">${t}</span>`).join('');
  return `
    <img src="${p.image}" alt="${p.name}" class="product-modal-img" />
    <div class="product-modal-body">
      <div class="product-modal-title">${p.name}</div>
      ${p.nameEn ? `<div style="color:var(--text-light);font-size:0.85rem;margin-bottom:8px">${p.nameEn}</div>` : ''}
      <div class="product-modal-desc">${p.desc}</div>
      <div class="product-modal-meta">${tags}</div>
      <div class="product-modal-footer">
        <div class="modal-price">${p.price} <small>${BAKERY_CONFIG.currency}</small></div>
        <div class="modal-qty-row">
          <button class="modal-qty-btn" onclick="changeModalQty(-1)">−</button>
          <span class="modal-qty-num" id="modal-qty">${state.productModalQty}</span>
          <button class="modal-qty-btn" onclick="changeModalQty(1)">+</button>
        </div>
        <button class="btn-primary" onclick="addToCart('${p.id}', parseInt(document.getElementById('modal-qty').textContent)); closeProductModal()">
          <i class="fa-solid fa-bag-shopping"></i> أضف للسلة
        </button>
      </div>
    </div>`;
}

function changeModalQty(delta) {
  state.productModalQty = Math.max(1, state.productModalQty + delta);
  const el = document.getElementById('modal-qty');
  if (el) el.textContent = state.productModalQty;
}

function closeProductModal(e) {
  if (e && e.target !== document.getElementById('product-overlay')) return;
  document.getElementById('product-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ══════════════════════════════════════════════════════════════
//  CART
// ══════════════════════════════════════════════════════════════
function addToCart(id, qty = 1) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = state.cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id, qty });
  }
  updateCartUI();
  showToast(`تمت الإضافة: ${product.name}`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCartUI();
}

function updateCartUI() {
  const total = state.cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) badge.textContent = total;

  // Items list
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');
  if (!itemsEl) return;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.style.display = '';
    footerEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = '';
  itemsEl.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${p.price * item.qty} ${BAKERY_CONFIG.currency}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
          <button class="remove-item" onclick="removeFromCart('${item.id}')"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`;
  }).join('');

  const subtotal = cartSubtotal();
  document.getElementById('cart-total-price').textContent = `${subtotal} ${BAKERY_CONFIG.currency}`;
}

function cartSubtotal() {
  return state.cart.reduce((s, i) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  const open = sidebar.classList.toggle('open');
  overlay.classList.toggle('active', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

// ══════════════════════════════════════════════════════════════
//  MENU TOGGLE
// ══════════════════════════════════════════════════════════════
function toggleMenu() {
  const nav = document.getElementById('mobile-nav');
  const ham = document.getElementById('hamburger');
  const open = nav.classList.toggle('open');
  ham.classList.toggle('open', open);
}

// ══════════════════════════════════════════════════════════════
//  AUTH (Saudi phone + OTP)
// ══════════════════════════════════════════════════════════════
function loadUserFromStorage() {
  try {
    const u = JSON.parse(localStorage.getItem('dar_bakery_user') || 'null');
    if (u && u.phone) {
      state.user = u;
      updateAuthButton();
    }
  } catch (_) {}
}

function updateAuthButton() {
  const btn = document.getElementById('auth-btn');
  const label = document.getElementById('auth-btn-label');
  if (!btn || !label) return;
  if (state.user) {
    label.textContent = `0${state.user.phone.slice(3, 6)}***`;
    btn.title = 'تسجيل خروج';
    btn.onclick = logout;
  } else {
    label.textContent = 'تسجيل الدخول';
    btn.onclick = openAuthModal;
  }
}

function logout() {
  if (!confirm('هل تريد تسجيل الخروج؟')) return;
  state.user = null;
  localStorage.removeItem('dar_bakery_user');
  updateAuthButton();
  showToast('تم تسجيل الخروج');
}

function openAuthModal() {
  if (state.user) { logout(); return; }
  document.getElementById('auth-step-phone').classList.remove('hidden');
  document.getElementById('auth-step-otp').classList.add('hidden');
  document.getElementById('phone-input').value = '';
  document.getElementById('auth-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('phone-input')?.focus(), 100);
}

function closeAuthModal(e) {
  if (e && e.target !== document.getElementById('auth-overlay')) return;
  document.getElementById('auth-overlay').classList.remove('active');
  document.body.style.overflow = '';
  clearInterval(state.countdownTimer);
}

function handlePhoneKey(e) {
  if (e.key === 'Enter') sendOTP();
}

function sendOTP() {
  const raw = document.getElementById('phone-input').value.trim().replace(/\s/g, '');
  if (!/^5[0-9]{8}$/.test(raw)) {
    shakeEl('phone-input');
    showToast('يرجى إدخال رقم جوال سعودي صحيح (مثال: 512345678)');
    return;
  }
  state.otpPhone = `+966${raw}`;
  // In a real app: call your SMS gateway here to send the OTP
  state.generatedOTP = '1234'; // Demo code
  document.getElementById('auth-step-phone').classList.add('hidden');
  document.getElementById('auth-step-otp').classList.remove('hidden');
  document.getElementById('otp-phone-display').textContent = state.otpPhone;
  clearOTPBoxes();
  startCountdown();
  setTimeout(() => document.querySelector('.otp-box')?.focus(), 100);
}

function clearOTPBoxes() {
  document.querySelectorAll('.otp-box').forEach(b => { b.value = ''; b.classList.remove('filled'); });
}

function otpKeyUp(input, idx) {
  const boxes = document.querySelectorAll('.otp-box');
  // Allow only digits
  input.value = input.value.replace(/[^0-9]/g, '');
  input.classList.toggle('filled', input.value.length > 0);
  if (input.value && idx < boxes.length - 1) {
    boxes[idx + 1].focus();
  }
  if (input.value === '' && idx > 0) {
    boxes[idx - 1].focus();
  }
  // Auto verify when all filled
  const allFilled = [...boxes].every(b => b.value.length === 1);
  if (allFilled) setTimeout(verifyOTP, 200);
}

function verifyOTP() {
  const boxes = document.querySelectorAll('.otp-box');
  const entered = [...boxes].map(b => b.value).join('');
  if (entered.length < 4) { showToast('أدخل الرمز كاملاً'); return; }

  if (entered === state.generatedOTP) {
    state.user = { phone: state.otpPhone };
    localStorage.setItem('dar_bakery_user', JSON.stringify(state.user));
    updateAuthButton();
    document.getElementById('auth-overlay').classList.remove('active');
    document.body.style.overflow = '';
    clearInterval(state.countdownTimer);
    showToast('تم تسجيل الدخول بنجاح 🎉');
  } else {
    shakeEl('otp-inputs');
    boxes.forEach(b => { b.value = ''; b.classList.remove('filled'); });
    boxes[0].focus();
    showToast('رمز التحقق غير صحيح');
  }
}

function backToPhone() {
  clearInterval(state.countdownTimer);
  document.getElementById('auth-step-otp').classList.add('hidden');
  document.getElementById('auth-step-phone').classList.remove('hidden');
}

function resendOTP() {
  clearOTPBoxes();
  startCountdown();
  showToast('تم إعادة إرسال الرمز');
}

function startCountdown() {
  let secs = 60;
  const timerEl = document.getElementById('resend-timer');
  const resendBtn = document.getElementById('resend-btn');
  const countdownEl = document.getElementById('countdown');
  if (timerEl) timerEl.classList.remove('hidden');
  if (resendBtn) resendBtn.classList.add('hidden');
  if (countdownEl) countdownEl.textContent = secs;
  clearInterval(state.countdownTimer);
  state.countdownTimer = setInterval(() => {
    secs--;
    if (countdownEl) countdownEl.textContent = secs;
    if (secs <= 0) {
      clearInterval(state.countdownTimer);
      if (timerEl) timerEl.classList.add('hidden');
      if (resendBtn) resendBtn.classList.remove('hidden');
    }
  }, 1000);
}

// ══════════════════════════════════════════════════════════════
//  CHECKOUT
// ══════════════════════════════════════════════════════════════
function proceedToCheckout() {
  if (state.cart.length === 0) { showToast('سلتك فارغة!'); return; }
  if (!state.user) {
    toggleCart();
    setTimeout(openAuthModal, 300);
    return;
  }
  toggleCart();
  state.checkoutStep = 1;
  state.deliveryMethod = 'pickup';
  state.deliveryAllowed = false;
  resetCheckoutSteps();
  document.getElementById('checkout-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  // Pre-select pickup
  document.querySelector('input[name="delivery"][value="pickup"]').checked = true;
  document.getElementById('location-check').style.display = 'none';
  document.getElementById('delivery-next-btn').disabled = false;
}

function closeCheckout(e) {
  if (e && e.target !== document.getElementById('checkout-overlay')) return;
  document.getElementById('checkout-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

function resetCheckoutSteps() {
  for (let i = 1; i <= 3; i++) {
    document.getElementById(`checkout-step-${i}`)?.classList.toggle('hidden', i !== 1);
    const indicator = document.getElementById(`cs-${i}`);
    if (indicator) {
      indicator.classList.remove('active', 'done');
      if (i === 1) indicator.classList.add('active');
    }
  }
}

function selectDelivery(method) {
  state.deliveryMethod = method;
  const locationCheck = document.getElementById('location-check');
  const nextBtn = document.getElementById('delivery-next-btn');

  if (method === 'delivery') {
    locationCheck.style.display = '';
    // Reset delivery state
    state.deliveryAllowed = false;
    nextBtn.disabled = true;
    updateLocationStatus('idle');
  } else {
    locationCheck.style.display = 'none';
    state.deliveryAllowed = false;
    nextBtn.disabled = false;
  }
}

function updateLocationStatus(status, message) {
  const statusEl = document.getElementById('location-status');
  const locateBtn = document.getElementById('locate-btn');
  const nextBtn = document.getElementById('delivery-next-btn');
  if (!statusEl) return;

  statusEl.className = 'location-status';
  if (status === 'idle') {
    statusEl.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i><span>يرجى السماح بتحديد موقعك للتحقق من التوصيل</span>`;
    if (locateBtn) locateBtn.style.display = '';
    if (nextBtn) nextBtn.disabled = true;
  } else if (status === 'loading') {
    statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>جاري تحديد موقعك...</span>`;
    if (locateBtn) locateBtn.style.display = 'none';
    if (nextBtn) nextBtn.disabled = true;
  } else if (status === 'success') {
    statusEl.classList.add('success');
    statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    if (locateBtn) locateBtn.style.display = 'none';
    if (nextBtn) nextBtn.disabled = false;
    state.deliveryAllowed = true;
  } else if (status === 'error') {
    statusEl.classList.add('error');
    statusEl.innerHTML = `<i class="fa-solid fa-circle-xmark"></i><span>${message}</span>`;
    if (locateBtn) { locateBtn.style.display = ''; locateBtn.textContent = 'حاول مجدداً'; }
    if (nextBtn) nextBtn.disabled = true;
    state.deliveryAllowed = false;
  }
}

function checkDeliveryRange() {
  if (!navigator.geolocation) {
    updateLocationStatus('error', 'متصفحك لا يدعم تحديد الموقع. يرجى اختيار الاستلام الشخصي.');
    return;
  }
  updateLocationStatus('loading');
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      state.customerLocation = { lat: latitude, lng: longitude };
      const dist = haversineKm(
        latitude, longitude,
        BAKERY_CONFIG.location.lat,
        BAKERY_CONFIG.location.lng
      );
      const distText = dist < 1
        ? `${Math.round(dist * 1000)} متر`
        : `${dist.toFixed(1)} كم`;

      if (dist <= BAKERY_CONFIG.location.radiusKm) {
        updateLocationStatus('success', `أنت ضمن نطاق التوصيل ✓ (${distText} من موقعنا)`);
      } else {
        updateLocationStatus('error',
          `موقعك بعيد عن نطاق التوصيل (${distText}). أقصى مسافة للتوصيل 5 كم. يمكنك اختيار الاستلام الشخصي.`);
      }
    },
    err => {
      let msg = 'تعذّر تحديد موقعك.';
      if (err.code === 1) msg = 'رفضت الإذن بتحديد الموقع. يرجى السماح من إعدادات المتصفح.';
      else if (err.code === 2) msg = 'تعذّر الحصول على الموقع. تأكد من تشغيل GPS.';
      updateLocationStatus('error', msg);
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

/** Haversine distance in km between two lat/lng points */
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function toRad(deg) { return deg * Math.PI / 180; }

function nextCheckoutStep() {
  const step = state.checkoutStep;

  // Validate step 1
  if (step === 1) {
    if (state.deliveryMethod === 'delivery' && !state.deliveryAllowed) {
      showToast('يرجى تحديد موقعك أولاً للتحقق من إمكانية التوصيل');
      return;
    }
    // Show address field only for delivery
    document.getElementById('address-group').style.display =
      state.deliveryMethod === 'delivery' ? '' : 'none';
  }

  // Validate step 2
  if (step === 2) {
    const name = document.getElementById('cust-name').value.trim();
    if (!name) { showToast('يرجى إدخال اسمك'); shakeEl('cust-name'); return; }
    if (state.deliveryMethod === 'delivery') {
      const addr = document.getElementById('cust-address').value.trim();
      if (!addr) { showToast('يرجى إدخال عنوانك'); shakeEl('cust-address'); return; }
    }
    buildOrderSummary();
  }

  // Move step
  document.getElementById(`checkout-step-${step}`).classList.add('hidden');
  document.getElementById(`checkout-step-${step + 1}`).classList.remove('hidden');
  const currIndicator = document.getElementById(`cs-${step}`);
  const nextIndicator = document.getElementById(`cs-${step + 1}`);
  if (currIndicator) { currIndicator.classList.remove('active'); currIndicator.classList.add('done'); }
  if (nextIndicator) { nextIndicator.classList.add('active'); }
  state.checkoutStep++;
}

function prevCheckoutStep() {
  const step = state.checkoutStep;
  document.getElementById(`checkout-step-${step}`).classList.add('hidden');
  document.getElementById(`checkout-step-${step - 1}`).classList.remove('hidden');
  const currIndicator = document.getElementById(`cs-${step}`);
  const prevIndicator = document.getElementById(`cs-${step - 1}`);
  if (currIndicator) currIndicator.classList.remove('active');
  if (prevIndicator) { prevIndicator.classList.remove('done'); prevIndicator.classList.add('active'); }
  state.checkoutStep--;
}

function buildOrderSummary() {
  const subtotal = cartSubtotal();
  const deliveryFee = state.deliveryMethod === 'delivery' ? BAKERY_CONFIG.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  document.getElementById('order-summary').innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="order-summary-item">
        <div>
          <div class="item-name">${p.name}</div>
          <div class="item-qty">× ${item.qty}</div>
        </div>
        <div class="item-price">${p.price * item.qty} ${BAKERY_CONFIG.currency}</div>
      </div>`;
  }).join('');

  document.getElementById('summary-subtotal').textContent = `${subtotal} ${BAKERY_CONFIG.currency}`;
  const feeRow = document.getElementById('delivery-fee-row');
  if (state.deliveryMethod === 'delivery') {
    feeRow.style.display = '';
    document.getElementById('summary-delivery').textContent = `${deliveryFee} ${BAKERY_CONFIG.currency}`;
  } else {
    feeRow.style.display = 'none';
  }
  document.getElementById('summary-total').textContent = `${total} ${BAKERY_CONFIG.currency}`;
}

function placeOrder() {
  const name = document.getElementById('cust-name').value.trim();
  const address = document.getElementById('cust-address')?.value.trim() || '';
  const notes = document.getElementById('cust-notes')?.value.trim() || '';
  const subtotal = cartSubtotal();
  const deliveryFee = state.deliveryMethod === 'delivery' ? BAKERY_CONFIG.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  let msg = `🥐 *طلب جديد من دار بيكري*\n\n`;
  msg += `👤 الاسم: ${name}\n`;
  msg += `📱 الجوال: ${state.user?.phone || 'غير مسجل'}\n`;
  msg += `🚚 طريقة الاستلام: ${state.deliveryMethod === 'delivery' ? 'توصيل' : 'استلام شخصي'}\n`;
  if (state.deliveryMethod === 'delivery' && address) msg += `📍 العنوان: ${address}\n`;
  msg += `\n📋 *تفاصيل الطلب:*\n`;
  state.cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (p) msg += `• ${p.name} × ${item.qty} = ${p.price * item.qty} ريال\n`;
  });
  msg += `\n💰 المجموع الفرعي: ${subtotal} ريال`;
  if (deliveryFee) msg += `\n🛵 رسوم التوصيل: ${deliveryFee} ريال`;
  msg += `\n✅ *الإجمالي: ${total} ريال*`;
  if (notes) msg += `\n\n📝 ملاحظات: ${notes}`;
  msg += `\n\n_الدفع نقداً عند الاستلام_`;

  const waNum = BAKERY_CONFIG.whatsappNumber;
  const waURL = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  window.open(waURL, '_blank');

  // Clear cart after order
  state.cart = [];
  updateCartUI();
  document.getElementById('checkout-overlay').classList.remove('active');
  document.body.style.overflow = '';
  showToast('جاري فتح واتساب لإتمام الطلب 🎉');
}

// ══════════════════════════════════════════════════════════════
//  WHATSAPP LINK
// ══════════════════════════════════════════════════════════════
function updateWhatsApp() {
  const num = BAKERY_CONFIG.whatsappNumber;
  const msg = encodeURIComponent('أهلاً! أريد الاستفسار عن منتجات دار بيكري');
  const url = `https://wa.me/${num}?text=${msg}`;
  const links = [document.getElementById('whatsapp-link'), document.getElementById('footer-wa')];
  links.forEach(el => { if (el) el.href = url; });
}

// ══════════════════════════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════════════════════════
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Shake animation ──────────────────────────────────────────
function shakeEl(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

// Inject shake keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%,60% { transform: translateX(-6px); }
    40%,80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(style);
