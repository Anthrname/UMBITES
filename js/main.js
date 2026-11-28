/**
 * UMBITES - Interactive Brand Website & WhatsApp Ordering Logic
 * Official Channels:
 *   WhatsApp: wa.me/6281398085183
 *   Instagram: @umbite.bar
 */

// Product catalog
const PRODUCTS = {
  'ubi-ungu': {
    id: 'ubi-ungu',
    name: 'UMBITE Ubi Ungu',
    category: 'Varian Rasa',
    price: 7500,
    thumb: 'images/crop-variant-ungu.jpg',
    desc: 'Kaya antosianin alami & topping kacang mete renyah'
  },
  'ubi-cilembu': {
    id: 'ubi-cilembu',
    name: 'UMBITE Ubi Cilembu',
    category: 'Varian Rasa',
    price: 7500,
    thumb: 'images/crop-variant-cilembu.jpg',
    desc: 'Manis legit alami khas Cilembu berpadu karamel madu'
  },
  'kentang': {
    id: 'kentang',
    name: 'UMBITE Kentang',
    category: 'Varian Rasa',
    price: 7500,
    thumb: 'images/crop-variant-kentang.jpg',
    desc: 'Gurih-manis seimbang berenergi dengan taburan biji wijen'
  },
  'triple-pack': {
    id: 'triple-pack',
    name: 'Triple Bite Pack (3 Pcs)',
    category: 'Paket Hemat',
    price: 20000,
    thumb: 'images/crop-three-variants-band.jpg',
    desc: 'Paket Komplit: 1 Ubi Ungu + 1 Ubi Cilembu + 1 Kentang'
  },
  'energy-box': {
    id: 'energy-box',
    name: 'Energy Box UMBITE (6 Pcs)',
    category: 'Paket Box',
    price: 38000,
    thumb: 'images/crop-purple-plate.jpg',
    desc: 'Box isi 6 pcs mix varian pilihan, super hemat & cocok buat hampers'
  }
};

// Cart State
const cart = {
  'ubi-ungu': 1,
  'ubi-cilembu': 1,
  'kentang': 1,
  'triple-pack': 0,
  'energy-box': 0
};

// Helper: Format Rupiah
function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
}

// ==========================================================================
// 1. WEB AUDIO API SYNTHESIZER (Crisp Pop, Snack Crunch & Victory Chime)
// ==========================================================================
let soundEnabled = true;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playPop() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(750, now + 0.08);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch (e) {}
}

function playCrunch() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const bufferSize = ctx.sampleRate * 0.09;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1600;
    filter.Q.value = 2.5;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.09);
  } catch (e) {}
}

function playTada() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime + i * 0.07;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    });
  } catch (e) {}
}

function toggleSoundFX() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById('sound-toggle-btn');
  if (btn) {
    if (soundEnabled) {
      btn.classList.add('sound-active');
      btn.querySelector('.sound-label').textContent = 'Sound: ON';
      playPop();
    } else {
      btn.classList.remove('sound-active');
      btn.querySelector('.sound-label').textContent = 'Sound: OFF';
    }
  }
}

// Particle Crumb Burst Effect for Fun Food Interaction
function createCrunchParticles(e) {
  playCrunch();
  if (!e) return;
  const x = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : window.innerWidth / 2);
  const y = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : window.innerHeight / 2);
  
  const crumbs = ['🍠', '🍯', '🥔', '🥜', '✨', '⭐', '😋'];
  const count = 10;
  
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'crumb-particle';
    p.textContent = crumbs[Math.floor(Math.random() * crumbs.length)];
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    
    const angle = (Math.random() * 360) * (Math.PI / 180);
    const distance = 40 + Math.random() * 90;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    const rot = -40 + Math.random() * 80;
    
    p.style.setProperty('--tx', `${tx}px`);
    p.style.setProperty('--ty', `${ty}px`);
    p.style.setProperty('--rot', `${rot}deg`);
    
    document.body.appendChild(p);
    setTimeout(() => {
      if (p.parentNode) p.parentNode.removeChild(p);
    }, 950);
  }
}

// Update Cart Count Badge with Jelly Bounce
function updateCartCountBadge() {
  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.textContent = totalItems;
    badge.classList.remove('jelly-bounce');
    void badge.offsetWidth; // trigger reflow
    badge.classList.add('jelly-bounce');
  }
}

// Update Item Quantity
function changeQty(productId, delta, event) {
  if (cart[productId] !== undefined) {
    const newQty = cart[productId] + delta;
    if (newQty >= 0) {
      cart[productId] = newQty;
      renderOrderSection();
      updateCartCountBadge();
      if (delta > 0 && event) {
        createCrunchParticles(event);
      }
    }
  }
}

// Quick Add from Product Cards
function quickOrderProduct(productId, event) {
  if (cart[productId] !== undefined) {
    if (cart[productId] === 0) {
      cart[productId] = 1;
    } else {
      cart[productId] += 1;
    }
    renderOrderSection();
    updateCartCountBadge();
    
    if (event) {
      createCrunchParticles(event);
    }
    
    const emojiMap = {
      'ubi-ungu': '🍠',
      'ubi-cilembu': '🍯',
      'kentang': '🥔',
      'triple-pack': '🎉',
      'energy-box': '📦'
    };
    const emoji = emojiMap[productId] || '😋';
    showToast(`${emoji} Nyam! Ditambahkan: <strong>${PRODUCTS[productId].name}</strong>`);
  }
}

// Interactive Mood Flavor Matcher
function highlightVariant(variantId, moodText) {
  // Update active state on mood buttons
  const buttons = document.querySelectorAll('.mood-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active');
  }

  // Update Toast text
  const feedbackText = document.getElementById('mood-feedback-text');
  if (feedbackText && moodText) {
    feedbackText.innerHTML = moodText;
  }

  // Target card animation
  const cardId = variantId === 'triple-pack' ? 'card-triple-pack' : `card-${variantId}`;
  const targetCard = document.getElementById(cardId);
  
  // Remove existing wobble from all cards
  document.querySelectorAll('.variant-card, .bundle-banner').forEach(c => {
    c.classList.remove('card-wobble-target');
  });

  if (targetCard) {
    targetCard.classList.add('card-wobble-target');
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Spawn playful particles over target card
    const rect = targetCard.getBoundingClientRect();
    createCrunchParticles({
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 3
    });
  }
}

// Render Order Summary and Live WhatsApp Message Preview
function renderOrderSection() {
  let subtotal = 0;
  let hasItems = false;
  let itemsListText = '';

  // Update quantity labels
  for (const [id, qty] of Object.entries(cart)) {
    const qtyElem = document.getElementById(`qty-${id}`);
    if (qtyElem) {
      qtyElem.textContent = qty;
    }

    if (qty > 0) {
      hasItems = true;
      const product = PRODUCTS[id];
      const itemTotal = product.price * qty;
      subtotal += itemTotal;
      itemsListText += `• ${product.name}: ${qty} pcs (${formatRupiah(itemTotal)})\n`;
    }
  }

  // Update Subtotal and Total DOM
  const subtotalElem = document.getElementById('order-subtotal');
  const totalElem = document.getElementById('order-grand-total');
  if (subtotalElem) subtotalElem.textContent = formatRupiah(subtotal);
  if (totalElem) totalElem.textContent = formatRupiah(subtotal);

  // Form Inputs
  const nameInput = document.getElementById('cust-name');
  const phoneInput = document.getElementById('cust-phone');
  const methodInput = document.querySelector('input[name="delivery-method"]:checked');
  const addressGroup = document.getElementById('address-group');
  const addressInput = document.getElementById('cust-address');
  const notesInput = document.getElementById('cust-notes');

  const custName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '[Nama Kamu]';
  const custPhone = phoneInput && phoneInput.value.trim() ? phoneInput.value.trim() : '[Nomor WhatsApp]';
  const methodVal = methodInput ? methodInput.value : 'booth';
  
  let methodText = '';
  if (methodVal === 'booth') {
    methodText = 'Ambil Langsung di Booth (Festival Citylink Mall Bandung - Tenant No. 20)';
    if (addressGroup) addressGroup.style.display = 'none';
  } else {
    methodText = 'Delivery / Kirim ke Alamat';
    if (addressGroup) addressGroup.style.display = 'block';
  }

  const custAddress = addressInput && addressInput.value.trim() ? addressInput.value.trim() : '(Alamat belum diisi)';
  const custNotes = notesInput && notesInput.value.trim() ? notesInput.value.trim() : '-';

  // Construct WhatsApp Message
  let waMessage = `Halo Admin UMBITE! 👋\n`;
  waMessage += `Saya ingin memesan snack bar sehat UMBITE:\n\n`;
  waMessage += `📋 *RINCIAN PESANAN:*\n`;
  
  if (hasItems) {
    waMessage += itemsListText;
  } else {
    waMessage += `(Belum ada varian dipilih. Silakan tambahkan minimal 1 varian)\n`;
  }

  waMessage += `----------------------------------------\n`;
  waMessage += `💰 *TOTAL PESANAN:* ${formatRupiah(subtotal)}\n\n`;
  waMessage += `👤 *DATA PEMESAN:*\n`;
  waMessage += `• Nama: ${custName}\n`;
  waMessage += `• No. Kontak: ${custPhone}\n`;
  waMessage += `• Metode: ${methodText}\n`;
  
  if (methodVal === 'delivery') {
    waMessage += `• Alamat Pengiriman: ${custAddress}\n`;
  }
  
  if (custNotes !== '-') {
    waMessage += `• Catatan Khusus: ${custNotes}\n`;
  }

  if (appliedPromoCode) {
    waMessage += `• 🎟️ Voucher/Hadiah: ${appliedPromoCode.code} (${appliedPromoCode.label})\n`;
  }
  
  waMessage += `\nApakah pesanan ini bisa diproses? Mohon konfirmasi ketersediaan & langkah selanjutnya. Terima kasih! ✨🌾`;

  // Display Live Preview
  const previewBox = document.getElementById('wa-message-preview');
  if (previewBox) {
    previewBox.textContent = waMessage;
  }

  // Update Submit Button State & URL
  const submitBtn = document.getElementById('btn-submit-order-wa');
  if (submitBtn) {
    const encoded = encodeURIComponent(waMessage);
    submitBtn.href = `https://wa.me/6281398085183?text=${encoded}`;
  }
}

// Show Toast
function showToast(msg) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${msg}`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// Direct Instagram Action
function openInstagramDirect(intent) {
  const igUrl = 'https://instagram.com/umbite.bar';
  window.open(igUrl, '_blank');
}

// Event Countdown Timer (Festival Citylink Event)
function initEventCountdown() {
  // Target: November 29, 2026, 22:00 WIB (UTC+7)
  const targetDate = new Date('2026-11-29T22:00:00+07:00').getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const daysElem = document.getElementById('countdown-days');
    const hoursElem = document.getElementById('countdown-hours');
    const minsElem = document.getElementById('countdown-mins');
    const secsElem = document.getElementById('countdown-secs');

    if (distance < 0) {
      if (daysElem) daysElem.textContent = '00';
      if (hoursElem) hoursElem.textContent = '00';
      if (minsElem) minsElem.textContent = '00';
      if (secsElem) secsElem.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysElem) daysElem.textContent = String(days).padStart(2, '0');
    if (hoursElem) hoursElem.textContent = String(hours).padStart(2, '0');
    if (minsElem) minsElem.textContent = String(minutes).padStart(2, '0');
    if (secsElem) secsElem.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

// Mobile Navbar Toggle
function initNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // Scroll effect on header
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });
}

// Attach Form Event Listeners
function initFormListeners() {
  const formElements = ['cust-name', 'cust-phone', 'cust-address', 'cust-notes'];
  formElements.forEach(id => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.addEventListener('input', renderOrderSection);
    }
  });

  const methodRadios = document.querySelectorAll('input[name="delivery-method"]');
  methodRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      document.querySelectorAll('.radio-pill-label').forEach(lbl => lbl.classList.remove('active'));
      const parentLabel = radio.closest('.radio-pill-label');
      if (parentLabel) parentLabel.classList.add('active');
      renderOrderSection();
    });
  });

  // Validation on submit click
  const submitBtn = document.getElementById('btn-submit-order-wa');
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
      if (totalItems === 0) {
        e.preventDefault();
        alert('Silakan pilih minimal 1 varian UMBITE sebelum mengirim pesanan!');
        return false;
      }
      const nameInput = document.getElementById('cust-name');
      if (nameInput && !nameInput.value.trim()) {
        const proceed = confirm('Nama pemesan belum diisi. Tetap lanjutkan ke WhatsApp?');
        if (!proceed) {
          e.preventDefault();
          nameInput.focus();
          return false;
        }
      }
      createCrunchParticles(e);
    });
  }
}

// ==========================================================================
// 2. INTERACTIVE CUSTOM BOX BUILDER ("Rakit Box UMBITE Impianmu")
// ==========================================================================
let customBoxSlots = []; // max 6 items
const MAX_BOX_SLOTS = 6;
const BOX_PRICE = 38000; // Special box price (normal 6 x 7500 = 45000, hemat 7000)

const VARIANT_META = {
  'ubi-ungu': {
    name: 'Ubi Ungu',
    emoji: '🍠',
    cssClass: 'var-ungu',
    flavor: 'Mete Crunch'
  },
  'ubi-cilembu': {
    name: 'Ubi Cilembu',
    emoji: '🍯',
    cssClass: 'var-cilembu',
    flavor: 'Honey Glazed'
  },
  'kentang': {
    name: 'Kentang',
    emoji: '🥔',
    cssClass: 'var-kentang',
    flavor: 'Savory Seeds'
  }
};

function addCustomBoxSlot(variantId, event) {
  if (customBoxSlots.length >= MAX_BOX_SLOTS) {
    showToast('⚠️ Box kamu sudah penuh (6 pcs)! Hapus slot jika ingin mengganti varian.');
    playPop();
    return;
  }
  
  customBoxSlots.push(variantId);
  playCrunch();
  if (event) createCrunchParticles(event);
  
  renderCustomBox();
  
  if (customBoxSlots.length === MAX_BOX_SLOTS) {
    playTada();
    showToast('🎉 Hore! Box isi 6 lengkap! Kamu hemat Rp 7.000 + bonus stiker pack!');
  }
}

function removeCustomBoxSlot(index) {
  if (index >= 0 && index < customBoxSlots.length) {
    customBoxSlots.splice(index, 1);
    playPop();
    renderCustomBox();
  }
}

function resetCustomBox() {
  customBoxSlots = [];
  playPop();
  renderCustomBox();
  showToast('Box telah dikosongkan.');
}

function renderCustomBox() {
  const container = document.getElementById('box-slots-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  for (let i = 0; i < MAX_BOX_SLOTS; i++) {
    const slotDiv = document.createElement('div');
    if (i < customBoxSlots.length) {
      const varId = customBoxSlots[i];
      const meta = VARIANT_META[varId];
      slotDiv.className = `box-slot slot-filled ${meta.cssClass}`;
      slotDiv.innerHTML = `
        <button type="button" class="slot-remove-btn" onclick="removeCustomBoxSlot(${i})" title="Hapus varian ini">×</button>
        <div class="slot-filled-emoji">${meta.emoji}</div>
        <div class="slot-filled-name">${meta.name}</div>
        <div style="font-size:0.65rem; opacity:0.85;">${meta.flavor}</div>
      `;
    } else {
      slotDiv.className = 'box-slot slot-empty';
      slotDiv.innerHTML = `
        <div class="slot-empty-num">${i + 1}</div>
        <div class="slot-empty-text">Pilih Rasa</div>
      `;
    }
    container.appendChild(slotDiv);
  }
  
  // Progress bar
  const fill = document.getElementById('box-progress-fill');
  const countLabel = document.getElementById('box-count-label');
  const pct = (customBoxSlots.length / MAX_BOX_SLOTS) * 100;
  if (fill) fill.style.width = `${pct}%`;
  if (countLabel) {
    countLabel.textContent = `${customBoxSlots.length} / ${MAX_BOX_SLOTS} Pcs Terpilih`;
  }
  
  // Complete Card
  const completeCard = document.getElementById('box-complete-card');
  if (completeCard) {
    if (customBoxSlots.length === MAX_BOX_SLOTS) {
      completeCard.style.display = 'flex';
    } else {
      completeCard.style.display = 'none';
    }
  }
}

function orderCustomBoxWA() {
  if (customBoxSlots.length !== MAX_BOX_SLOTS) {
    alert(`Silakan lengkapi 6 slot varian terlebih dahulu (saat ini ${customBoxSlots.length}/6).`);
    return;
  }
  
  // Count items
  const counts = { 'ubi-ungu': 0, 'ubi-cilembu': 0, 'kentang': 0 };
  customBoxSlots.forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  
  let breakdown = '';
  if (counts['ubi-ungu'] > 0) breakdown += `• Ubi Ungu: ${counts['ubi-ungu']} pcs\n`;
  if (counts['ubi-cilembu'] > 0) breakdown += `• Ubi Cilembu: ${counts['ubi-cilembu']} pcs\n`;
  if (counts['kentang'] > 0) breakdown += `• Kentang: ${counts['kentang']} pcs\n`;
  
  let msg = `Halo Admin UMBITE! 👋\n`;
  msg += `Saya ingin memesan *CUSTOM ENERGY BOX (6 PCS)* racikan sendiri:\n\n`;
  msg += `📦 *KOMPOSISI BOX:*\n${breakdown}`;
  msg += `----------------------------------------\n`;
  msg += `💰 *Harga Paket Hemat:* Rp 38.000 (Hemat Rp 7.000)\n`;
  if (appliedPromoCode) {
    msg += `🎟️ *Voucher Hadiah:* ${appliedPromoCode.code} (${appliedPromoCode.label})\n`;
  }
  msg += `\nMohon konfirmasi pesanan custom box saya. Terima kasih! ✨🌾`;
  
  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/6281398085183?text=${encoded}`, '_blank');
}

// ==========================================================================
// 3. LUCKY BITE WHEEL MINIGAME (Spin & Win Real Discounts / Perks)
// ==========================================================================
let appliedPromoCode = null;
let isSpinning = false;
let wheelRotation = 0;

const WHEEL_PRIZES = [
  { label: 'Diskon Rp 2.500', code: 'LUCKY-2500', color: '#32166F', textColor: '#FFF' },
  { label: 'Tester Booth Gratis', code: 'FREE-TESTER', color: '#F5A623', textColor: '#1A0D36' },
  { label: 'Stiker Pack UMBITE', code: 'STICKER-PACK', color: '#4A229E', textColor: '#FFF' },
  { label: 'Voucher Diskon 10%', code: 'BITE-10PCT', color: '#FFAE00', textColor: '#1A0D36' },
  { label: 'Bonus 1 Bar Extra', code: 'BONUS-BAR', color: '#200D47', textColor: '#FFF' },
  { label: 'Free Ongkir Bandung', code: 'FREE-ONGKIR', color: '#E09315', textColor: '#1A0D36' }
];

function initLuckyWheel() {
  const canvas = document.getElementById('wheel-canvas');
  if (!canvas) return;
  drawWheel(0);
}

function drawWheel(angleOffset) {
  const canvas = document.getElementById('wheel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const numSlices = WHEEL_PRIZES.length;
  const sliceAngle = (2 * Math.PI) / numSlices;
  const radius = canvas.width / 2;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.save();
  ctx.translate(radius, radius);
  ctx.rotate(angleOffset);
  
  for (let i = 0; i < numSlices; i++) {
    const prize = WHEEL_PRIZES[i];
    const startAngle = i * sliceAngle;
    const endAngle = startAngle + sliceAngle;
    
    // Draw Slice
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius - 4, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = prize.color;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#FFF';
    ctx.stroke();
    
    // Draw Label Text
    ctx.save();
    ctx.rotate(startAngle + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = prize.textColor;
    ctx.font = 'bold 13px "Fredoka", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(prize.label, radius - 24, 5);
    ctx.restore();
  }
  
  ctx.restore();
}

function spinWheel(event) {
  if (isSpinning) return;
  isSpinning = true;
  playPop();
  
  const canvas = document.getElementById('wheel-canvas');
  if (!canvas) return;
  
  const totalSlices = WHEEL_PRIZES.length;
  const sliceDeg = 360 / totalSlices;
  
  // Pick random target slice index
  const winningIndex = Math.floor(Math.random() * totalSlices);
  const extraRotations = 5 + Math.floor(Math.random() * 3); // 5 to 7 full spins
  
  // Angle so winning slice stops at top pointer (270 deg / -90 deg)
  const targetDeg = (360 * extraRotations) + (360 - (winningIndex * sliceDeg) - sliceDeg / 2) - 90;
  
  const duration = 4000; // ms
  const startAngle = wheelRotation;
  const startTime = performance.now();
  
  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentAngleDeg = startAngle + targetDeg * easeOut;
    
    drawWheel((currentAngleDeg * Math.PI) / 180);
    
    // Tick sound periodically
    if (Math.floor(currentAngleDeg / 60) % 2 === 0 && progress < 0.85) {
      playPop();
    }
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      wheelRotation = currentAngleDeg % 360;
      isSpinning = false;
      const wonPrize = WHEEL_PRIZES[winningIndex];
      appliedPromoCode = wonPrize;
      
      playTada();
      createCrunchParticles(event || { clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 });
      
      showPrizeModal(wonPrize);
      renderOrderSection(); // auto update WhatsApp preview with prize code!
    }
  }
  
  requestAnimationFrame(animate);
}

function showPrizeModal(prize) {
  const modal = document.getElementById('wheel-prize-modal');
  const codeElem = document.getElementById('prize-code-display');
  const labelElem = document.getElementById('prize-label-display');
  
  if (modal && codeElem && labelElem) {
    codeElem.textContent = prize.code;
    labelElem.textContent = prize.label;
    modal.style.display = 'block';
    modal.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  
  showToast(`🎁 Selamat! Kamu memenangkan: ${prize.label}`);
}

function copyPrizeCode() {
  if (appliedPromoCode) {
    navigator.clipboard.writeText(appliedPromoCode.code).then(() => {
      playPop();
      showToast(`Kode ${appliedPromoCode.code} disalin! Otomatis terpasang di pemesanan WA.`);
    });
  }
}

// ==========================================================================
// 4. SMART ENERGY & ACTIVITY CALCULATOR
// ==========================================================================
let currentActivity = 'workout';
let currentHours = 2;

const ACTIVITY_DATA = {
  workout: {
    name: 'Workout / Olahraga',
    icon: '🏃‍♂️',
    calsPerHour: 350,
    recVariant: 'Ubi Cilembu + Kentang',
    recText: 'Kombinasi energi karamel madu dan kalium kentang untuk ketahanan otot optimal tanpa kram.'
  },
  work: {
    name: 'Kerja / Lembur / Kuliah',
    icon: '💻',
    calsPerHour: 130,
    recVariant: 'Ubi Ungu & Mete',
    recText: 'Kaya antosianin dan antioksidan untuk menjaga fokus mata depan layar dan stamina konsentrasi.'
  },
  travel: {
    name: 'Traveling / Road Trip',
    icon: '🚗',
    calsPerHour: 180,
    recVariant: 'Triple Bite Pack',
    recText: 'Porsi praktis dan variatif, teman setia di perjalanan bebas repot dan tahan lapar.'
  },
  chill: {
    name: 'Santai Sore / Ngopi',
    icon: '☕',
    calsPerHour: 90,
    recVariant: 'Ubi Cilembu Legit',
    recText: 'Rasa manis legit alami yang sempurna mendampingi kopi hitam atau teh hangat.'
  }
};

function initEnergyCalculator() {
  const rangeInput = document.getElementById('calc-hours-range');
  if (rangeInput) {
    rangeInput.addEventListener('input', (e) => {
      currentHours = parseFloat(e.target.value);
      const valDisplay = document.getElementById('calc-hours-display');
      if (valDisplay) valDisplay.textContent = `${currentHours} Jam`;
      calcEnergy();
    });
  }
  calcEnergy();
}

function setCalcActivity(act) {
  currentActivity = act;
  document.querySelectorAll('.activity-option-btn').forEach(btn => btn.classList.remove('active'));
  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active');
  }
  playPop();
  calcEnergy();
}

function calcEnergy() {
  const data = ACTIVITY_DATA[currentActivity];
  if (!data) return;
  
  const totalCals = Math.round(data.calsPerHour * currentHours);
  // 1 bar UMBITE ~ 150-180 kkal
  const barsNeeded = Math.max(1, Math.round(totalCals / 160));
  
  const calsDisplay = document.getElementById('calc-cals-result');
  const barsDisplay = document.getElementById('calc-bars-result');
  const textDisplay = document.getElementById('calc-rec-text');
  
  if (calsDisplay) calsDisplay.textContent = `${totalCals} kkal`;
  if (barsDisplay) barsDisplay.textContent = `${barsNeeded} Bar UMBITE (${data.recVariant})`;
  if (textDisplay) textDisplay.textContent = data.recText;
}

// ==========================================================================
// 5. LIVE FRESH BATCH TICKER ROTATOR
// ==========================================================================
function initFreshBatchTicker() {
  const tickerElem = document.getElementById('fresh-batch-text');
  if (!tickerElem) return;
  
  const alerts = [
    '🍠 Fresh Batch: 50 pcs Ubi Ungu Mete baru selesai dipanggang fresh!',
    '🎪 Booth Festival Citylink Mall Tenant 20 buka hingga 22:00 WIB!',
    '🍯 Ubi Cilembu Madu menjadi varian favorit terlaris hari ini!',
    '📦 18 Paket Triple Bite Pack telah terkirim ke pelanggan hari ini!',
    '🥔 Varian Kentang Savory Wijen siap menemani carbo boost sore kamu!'
  ];
  
  let index = 0;
  setInterval(() => {
    index = (index + 1) % alerts.length;
    tickerElem.style.opacity = '0';
    setTimeout(() => {
      tickerElem.textContent = alerts[index];
      tickerElem.style.opacity = '1';
    }, 300);
  }, 7000);
}

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();
  initEventCountdown();
  initFormListeners();
  renderOrderSection();
  updateCartCountBadge();
  renderCustomBox();
  initLuckyWheel();
  initEnergyCalculator();
  initFreshBatchTicker();
});
