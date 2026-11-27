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

// Update Cart Count Badge
function updateCartCountBadge() {
  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.textContent = totalItems;
  }
}

// Update Item Quantity
function changeQty(productId, delta) {
  if (cart[productId] !== undefined) {
    const newQty = cart[productId] + delta;
    if (newQty >= 0) {
      cart[productId] = newQty;
      renderOrderSection();
      updateCartCountBadge();
    }
  }
}

// Quick Add from Product Cards
function quickOrderProduct(productId) {
  if (cart[productId] !== undefined) {
    if (cart[productId] === 0) {
      cart[productId] = 1;
    } else {
      cart[productId] += 1;
    }
    renderOrderSection();
    updateCartCountBadge();
    showToast(`Ditambahkan ke pesanan: ${PRODUCTS[productId].name}`);
    
    // Smooth scroll to order section
    const orderSection = document.getElementById('order-section');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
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
    });
  }
}

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();
  initEventCountdown();
  initFormListeners();
  renderOrderSection();
  updateCartCountBadge();
});
