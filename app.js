// زر نسيت كلمة السر
const forgotPasswordLink = document.getElementById('forgot-password-link');
if (forgotPasswordLink) {
  forgotPasswordLink.onclick = function(e) {
    e.preventDefault();
    alert('يرجى التواصل مع الإدارة عبر البريد: zigabilel2@gmail.com لاستعادة كلمة المرور.');
  };
}
// إعداد EmailJS (ضع بياناتك هنا)
const EMAILJS_SERVICE_ID = 'service_2t2dyq1'; // Service ID الحقيقي
const EMAILJS_TEMPLATE_ID = 'template_fewj5wu'; // Template ID الحقيقي
const EMAILJS_USER_ID = 'oiZYSwTTAoTzSyBrR'; // Public Key الحقيقي

if (window.emailjs) {
  emailjs.init(EMAILJS_USER_ID);
}
// بيانات المستخدمين
let users = [
  { email: 'owner@vegashop.com', password: 'owner123' },
  { email: 'zigabilel2@gmail.com', password: 'admin123' }
];

// بيانات المنتجات
let products = [
  { id: 1, name: 'بطاقة شحن بلايستيشن', price: 240, img: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Playstation_logo_colour.svg' },
  { id: 2, name: 'بطاقة شحن اكس بوكس', price: 240, img: 'https://imgs.search.brave.com/G61So7G370Z2w_5IU35Mov94eP_St826KnSGLmomYyA/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMueGJveHNlcnZp/Y2VzLmNvbS9hc3Nl/dHMvNWMvNTUvNWM1/NTQ3MTUtZmFjNC00/YzA5LTgwMDYtZDhl/NjJkMzU1MTU3Lmpw/Zz9uPVhib3hfU2hh/cmluZ19YYm94LTIw/MTktV2hpdGUtb24t/R3JlZW5fMjAweDIw/MC5qcGc' },
  { id: 3, name: 'لعبة FIFA 25', price: 3500, img: 'https://imgs.search.brave.com/PlBLkv57hZ5fmzie_Ui0ufio8Is89p7X75m-ZxRuDFU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c29tb3N4Ym94LmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/NC8wNy9lYS1zcG9y/dHMtZmMtMjUtbG9n/by1maWx0cmFkby0x/LXNvbW9zeGJveC5q/cGVnLndlYnA' },
  { id: 4, name: 'جواهر فري فاير', price: 24, img: 'https://imgs.search.brave.com/tOIfX3QO66cPV69AVoaDF491BhFT-RBKxcAENDIEcmM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YWxtZXNhc3BvcnRz/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyNS8wNC8lRDgl/QjQlRDglQUQlRDkl/ODYtJUQ4JUFDJUQ5/JTg4JUQ4JUE3JUQ5/JTg3JUQ4JUIxLSVE/OSU4MSVEOCVCMSVE/OSU4QS0lRDklODEl/RDglQTclRDklOEEl/RDglQjEtNzY4eDQ4/MC0xLndlYnA' }
];


// السلة
let cart = [];
// الطلبات
let orders = [];
let currentUser = null;

// عرض المنتجات
function renderProducts() {
  const list = document.getElementById('product-list');
  list.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product animated-section';
    div.innerHTML = `
      <div style="width:48px;height:48px;background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;box-shadow:0 2px 8px #b97aff33;">
        <img src="${p.img}" alt="${p.name}" style="max-width:32px;max-height:32px;object-fit:contain;display:block;" />
      </div>
      <h3 style='font-size:1.1rem'>${p.name}</h3>
      <p style='font-size:0.95rem'>السعر: ${p.price} دينار</p>
      <button class="add-to-cart-btn" data-id="${p.id}" style="margin-top:8px;padding:6px 16px;background:linear-gradient(90deg,#6c2eb7,#b97aff);color:#fff;border:none;border-radius:8px;cursor:pointer;transition:background 0.3s;display:flex;align-items:center;gap:6px;">
        <span>أضف إلى السلة</span> <span style="font-size:1.2em;">🛒</span>
      </button>
    `;
    list.appendChild(div);
  });
  // تفعيل أزرار السلة
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.onclick = function() {
      const id = Number(this.getAttribute('data-id'));
      const product = products.find(p => p.id === id);
      if (product) {
        cart.push(product);
        updateCartIcon();
        alert('تمت إضافة المنتج إلى السلة!');
      }
    };
  });
}

// تحديث أيقونة السلة
function updateCartIcon() {
  const cartIcon = document.getElementById('cart-icon');
  const cartCount = document.getElementById('cart-count');
  if (cart.length > 0) {
    cartIcon.style.display = 'inline-block';
    cartCount.textContent = cart.length;
  } else {
    cartIcon.style.display = 'none';
    cartCount.textContent = '0';
  }
}

// عرض السلة
function showCart() {
  const cartModal = document.getElementById('cart-modal');
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  cartList.innerHTML = '';
  if (cart.length === 0) {
    cartList.innerHTML = '<li>السلة فارغة</li>';
    cartTotal.textContent = '';
  } else {
    let total = 0;
    cart.forEach((item, i) => {
      total += item.price;
      const li = document.createElement('li');
      li.innerHTML = `${item.name} - ${item.price} دينار <button data-index="${i}" style="background:#b97aff;color:#fff;border:none;border-radius:6px;padding:2px 10px;margin-right:8px;cursor:pointer;">حذف</button>`;
      cartList.appendChild(li);
    });
    cartTotal.textContent = `الإجمالي: ${total} دينار`;
    // حذف منتج من السلة
    cartList.querySelectorAll('button').forEach(btn => {
      btn.onclick = function() {
        const idx = Number(this.getAttribute('data-index'));
        cart.splice(idx, 1);
        updateCartIcon();
        showCart();
      };
    });
  }
  cartModal.style.display = 'flex';
}

// إغلاق السلة
function closeCart() {
  document.getElementById('cart-modal').style.display = 'none';
}

// زر الدفع
function goToCheckout() {
  if (cart.length === 0) {
    alert('السلة فارغة!');
    return;
  }
  // إظهار نافذة الدفع
  document.getElementById('payment-modal').style.display = 'flex';
}

// إغلاق نافذة الدفع
function closePayment() {
  document.getElementById('payment-modal').style.display = 'none';
}


// زر "تم الدفع" في نافذة فليكسي
const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
if (confirmPaymentBtn) {
  confirmPaymentBtn.onclick = function() {
    // حفظ الطلب
    let orderObj = null;
    if (cart.length > 0 && currentUser) {
      orderObj = {
        user: currentUser.email,
        items: cart.map(item => ({ name: item.name, price: item.price })),
        date: new Date().toLocaleString()
      };
      orders.push(orderObj);
      // إرسال الطلب عبر EmailJS
      if (window.emailjs && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
        const itemsText = orderObj.items.map(i => `${i.name} - ${i.price} دج`).join('\n');
        emailjs.send(EMAILJS_SERVICE_ID, 'template_f8klkxs', {
          to_email: 'zigabilel2@gmail.com',
          user_email: orderObj.user,
          order_date: orderObj.date,
          order_items: itemsText
        }).then(function() {
          console.log('تم إرسال الطلب إلى البريد بنجاح');
        }, function(error) {
          console.error('فشل إرسال الطلب عبر البريد:', error);
        });
      }
    }
    // إذا الأدمن مسجل دخول، حدث قائمة الطلبات
  if (currentUser && currentUser.email === 'zigabilel2@gmail.com') {
      alert('تم استلام الدفع! سيتم معالجة طلبك قريباً.');
      closePayment();
      closeCart();
      cart = [];
      updateCartIcon();
      renderOrders();
    } else {
      // للمشتري: عرض نافذة "طلبك في الطريق"
      closePayment();
      closeCart();
      cart = [];
      updateCartIcon();
      showOrderConfirm();
    }
// نافذة "طلبك في الطريق"
function showOrderConfirm() {
  const modal = document.getElementById('order-confirm-modal');
  if (!modal) return;
  modal.style.display = 'flex';
  // إغلاق تلقائي بعد 5 ثوانٍ
  setTimeout(() => { modal.style.display = 'none'; }, 5000);
}

// زر إغلاق نافذة "طلبك في الطريق"
const closeOrderConfirmBtn = document.getElementById('close-order-confirm-btn');
if (closeOrderConfirmBtn) {
  closeOrderConfirmBtn.onclick = function() {
    document.getElementById('order-confirm-modal').style.display = 'none';
  };
}
  };
}

// زر إغلاق نافذة الدفع
const closePaymentBtn = document.getElementById('close-payment-btn');
if (closePaymentBtn) {
  closePaymentBtn.onclick = closePayment;
}

// تحقق من الرمز عند التسجيل
let pendingVerification = null;
let lastVerificationCode = null;

const registerForm = document.getElementById('register-form');
if (registerForm) {
  registerForm.onsubmit = function(e) {
    e.preventDefault();
    const username = registerForm.elements[0].value;
    const email = registerForm.elements[1].value;
    const password = registerForm.elements[2].value;
    if (users.find(u => u.email === email)) {
      alert('البريد الإلكتروني مستخدم بالفعل!');
      return;
    }
    // توليد رمز تحقق عشوائي
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    lastVerificationCode = code;
    pendingVerification = { email, password, username };
    // إرسال الرمز عبر EmailJS
    if (window.emailjs && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: email,
        verify_code: code,
        username: username
      }).then(function() {
        // إظهار نافذة التحقق
        showVerifyModal();
      }, function(error) {
        alert('تعذر إرسال رمز التحقق للبريد. حاول مرة أخرى.');
      });
    } else {
      // في حال عدم توفر EmailJS
      alert('رمز التحقق الخاص بك: ' + code);
      showVerifyModal();
    }
  };
}

function showVerifyModal() {
  document.getElementById('verify-modal').style.display = 'flex';
  document.getElementById('verify-code-input').value = '';
  document.getElementById('verify-error').style.display = 'none';
}

// زر تفعيل الحساب بعد إدخال الرمز
const verifyCodeBtn = document.getElementById('verify-code-btn');
if (verifyCodeBtn) {
  verifyCodeBtn.onclick = function() {
    const inputCode = document.getElementById('verify-code-input').value.trim();
    const errorMsg = document.getElementById('verify-error');
    if (inputCode === lastVerificationCode && pendingVerification) {
      users.push({
        email: pendingVerification.email,
        password: pendingVerification.password,
        username: pendingVerification.username
      });
      document.getElementById('verify-modal').style.display = 'none';
      document.getElementById('register-section').style.display = 'none';
      document.getElementById('login-section').style.display = 'block';
      alert('تم تفعيل الحساب بنجاح! يمكنك الآن تسجيل الدخول.');
      pendingVerification = null;
      lastVerificationCode = null;
    } else {
      errorMsg.textContent = 'رمز التحقق غير صحيح!';
      errorMsg.style.display = 'block';
    }
  };
}

// زر إغلاق نافذة التحقق
const closeVerifyBtn = document.getElementById('close-verify-btn');
if (closeVerifyBtn) {
  closeVerifyBtn.onclick = function() {
    document.getElementById('verify-modal').style.display = 'none';
    pendingVerification = null;
    lastVerificationCode = null;
  };
}


// تسجيل الدخول
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.onsubmit = function(e) {
    e.preventDefault();
    const email = loginForm.elements[0].value;
    const password = loginForm.elements[1].value;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      currentUser = user;
      document.getElementById('login-section').style.display = 'none';
      document.getElementById('register-section').style.display = 'none';
      document.getElementById('logout-btn').style.display = 'inline-block';
  if (user.email === 'zigabilel2@gmail.com') {
        document.getElementById('main-content').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        renderOrders();
      } else {
        document.getElementById('main-content').style.display = 'block';
        document.getElementById('admin-panel').style.display = 'none';
        renderProducts();
        updateCartIcon();
      }
    } else {
      alert('بيانات الدخول غير صحيحة!');
    }
  };
}

// عرض الطلبات للأدمن
function renderOrders() {
  const ordersList = document.getElementById('orders-list');
  if (!ordersList) return;
  ordersList.innerHTML = '';
  if (orders.length === 0) {
    ordersList.innerHTML = '<li>لا توجد طلبات بعد.</li>';
    return;
  }
  orders.forEach((order, idx) => {
    const li = document.createElement('li');
    li.style.marginBottom = '18px';
    li.innerHTML = `<b>العميل:</b> ${order.user}<br><b>التاريخ:</b> ${order.date}<br><b>المنتجات:</b><ul style='margin:4px 0 0 0;padding-right:18px;'>${order.items.map(i => `<li>${i.name} - ${i.price} دج</li>`).join('')}</ul>`;
    ordersList.appendChild(li);
  });
}

// أنيميشن عند التمرير
const animatedSections = document.querySelectorAll('.animated-section');
window.addEventListener('scroll', () => {
  animatedSections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.style.animation = 'fadeInUp 1s';
      sec.style.opacity = 1;
    }
  });
});

// تفعيل عرض المنتجات عند التحميل


window.onload = function() {
  // إظهار صفحة الدخول فقط عند التحميل
  document.getElementById('main-content').style.display = 'none';
  document.getElementById('admin-panel').style.display = 'none';
  document.getElementById('register-section').style.display = 'none';
  document.getElementById('login-section').style.display = 'block';
  document.getElementById('logout-btn').style.display = 'none';
  updateCartIcon();
  currentUser = null;

  // زر التنقل إلى التسجيل
  const showRegister = document.getElementById('show-register');
  if (showRegister) {
    showRegister.onclick = function(e) {
      e.preventDefault();
      document.getElementById('login-section').style.display = 'none';
      document.getElementById('register-section').style.display = 'block';
    };
  }
  // زر التنقل إلى تسجيل الدخول
  const showLogin = document.getElementById('show-login');
  if (showLogin) {
    showLogin.onclick = function(e) {
      e.preventDefault();
      document.getElementById('register-section').style.display = 'none';
      document.getElementById('login-section').style.display = 'block';
    };
  }

  // تفعيل أيقونة السلة
  const cartIcon = document.getElementById('cart-icon');
  if (cartIcon) {
    cartIcon.onclick = showCart;
  }
  // زر إغلاق السلة
  const closeCartBtn = document.getElementById('close-cart-btn');
  if (closeCartBtn) {
    closeCartBtn.onclick = closeCart;
  }
  // زر الدفع
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.onclick = goToCheckout;
  }
  // زر تسجيل الخروج
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.onclick = function() {
      document.getElementById('main-content').style.display = 'none';
      document.getElementById('admin-panel').style.display = 'none';
      document.getElementById('login-section').style.display = 'block';
      document.getElementById('logout-btn').style.display = 'none';
      cart = [];
      currentUser = null;
      updateCartIcon();
    };
  }
};
