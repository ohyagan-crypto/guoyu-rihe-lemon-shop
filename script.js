const products = {
  single: {
    id: "single",
    name: "單包嚐鮮組",
    desc: "1 包檸好時光海鹽脆皮果",
    price: 199
  },
  triple: {
    id: "triple",
    name: "三包分享組",
    desc: "3 包分享組合",
    price: 549
  },
  family: {
    id: "family",
    name: "六包幸福組",
    desc: "6 包日常補貨組",
    price: 999
  }
};

const benefitText = {
  "鹹甜開胃": "檸檬酸甜先打開味蕾，尾韻帶一點海鹽鹹香，飯後或下午都很順口。",
  "日曬海鹽": "海鹽不是搶味，而是把檸檬香氣托出來，讓整體更耐吃。",
  "脆皮口感": "外層乾爽脆口，不容易黏手，適合邊工作、邊追劇、邊聊天時享用。",
  "安心製程": "主打天然取材與無人工添加，做成日常能放心分享的小點心。"
};

const ingredientText = {
  lemon: "新鮮檸檬提供明亮果酸與清香，是整包零食最重要的清爽來源。",
  salt: "日曬海鹽讓甜味更立體，吃起來不單調，也不會只有甜膩感。",
  crisp: "脆皮工藝讓外層有明確咬感，內裡保留酸甜果韻，層次更完整。",
  care: "安心製程強調無人工添加與衛生包裝，方便帶出門或分送。"
};

const tasteText = {
  shell: {
    title: "爽脆外殼",
    copy: "入口先感受到俐落脆感，乾爽不黏手，適合隨時補充小確幸。"
  },
  salt: {
    title: "海鹽提味",
    copy: "淡淡鹹香把檸檬甜感拉出來，尾韻清爽，不會越吃越膩。"
  },
  fruit: {
    title: "果肉內餡",
    copy: "果香與酸甜在咀嚼後慢慢釋放，一顆就能有完整層次。"
  }
};

const usageText = {
  "開胃解膩": "推薦單包嚐鮮組，飯後一兩顆剛好清爽。",
  "追劇零食": "推薦三包分享組，份量適合和朋友一起看劇。",
  "辦公室點心": "推薦三包分享組，抽屜放一包，下午補充精神。",
  "旅行隨身包": "推薦六包幸福組，出門、車上、飯店都能分裝攜帶。"
};

const shareText = {
  single: "獨立包裝能減少接觸，放包包、抽屜或車上都方便。",
  anytime: "下午茶、飯後、戶外移動時都能快速享用，不需要額外餐具。",
  gift: "酸甜口味接受度高，適合當作辦公室小禮或朋友聚會分享。"
};

const qualityText = {
  source: "以自然檸檬香與日曬海鹽為核心，避免過度調味。",
  light: "輕盈點心定位，適合想吃零食但不想太有負擔的時刻。",
  check: "從口感、包裝到批次穩定度都需要把關，讓每包體驗一致。",
  tw: "以台灣市場喜好的酸甜鹹香做風味調整，日常送禮都適合。"
};

const cartKey = "guoyu-rihe-cart";
let cart = loadCart();
let toastTimer;

const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const checkoutForm = document.querySelector("#checkoutForm");
const orderMessage = document.querySelector("#orderMessage");
const toast = document.querySelector("#toast");

function formatPrice(value) {
  return `NT$${value.toLocaleString("zh-TW")}`;
}

function loadCart() {
  try {
    const saved = localStorage.getItem(cartKey);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem(cartKey, JSON.stringify(cart));
}

function cartQuantity() {
  return Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  return Object.values(cart).reduce((sum, item) => {
    return sum + products[item.id].price * item.qty;
  }, 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(id) {
  if (!products[id]) return;
  cart[id] = cart[id] || { id, qty: 0 };
  cart[id].qty += 1;
  saveCart();
  renderCart();
  showToast(`${products[id].name} 已加入購物車`);
}

function changeQuantity(id, amount) {
  if (!cart[id]) return;
  cart[id].qty += amount;
  if (cart[id].qty <= 0) {
    delete cart[id];
  }
  saveCart();
  renderCart();
}

function removeItem(id) {
  delete cart[id];
  saveCart();
  renderCart();
  showToast("已從購物車移除");
}

function renderCart() {
  const items = Object.values(cart);
  cartCount.textContent = String(cartQuantity());
  cartTotal.textContent = formatPrice(cartSubtotal());

  if (!items.length) {
    cartItems.innerHTML = `<p class="cart-empty">購物車目前是空的，先選一組檸好時光吧。</p>`;
    return;
  }

  cartItems.innerHTML = items
    .map((item) => {
      const product = products[item.id];
      return `
        <article class="cart-item">
          <div>
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <strong>${formatPrice(product.price * item.qty)}</strong>
          </div>
          <div class="quantity-tools" aria-label="${product.name}數量">
            <button type="button" data-qty="${item.id}" data-amount="-1" aria-label="減少數量">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty="${item.id}" data-amount="1" aria-label="增加數量">+</button>
          </div>
          <button class="remove-item" type="button" data-remove="${item.id}">移除</button>
        </article>
      `;
    })
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.addToCart);
    openCart();
  });
});

document.querySelector("[data-open-cart]").addEventListener("click", openCart);
document.querySelector("[data-close-cart]").addEventListener("click", closeCart);
cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) closeCart();
});

cartItems.addEventListener("click", (event) => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (qtyButton) {
    changeQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.amount));
  }
  if (removeButton) {
    removeItem(removeButton.dataset.remove);
  }
});

document.querySelectorAll("[data-benefit]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#benefitNote").textContent = benefitText[button.dataset.benefit];
    showToast(`已切換：${button.dataset.benefit}`);
  });
});

document.querySelectorAll("[data-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#ingredientDetail").textContent = ingredientText[button.dataset.detail];
  });
});

document.querySelectorAll("[data-taste]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-taste]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const data = tasteText[button.dataset.taste];
    document.querySelector("#tasteCard").innerHTML = `<h3>${data.title}</h3><p>${data.copy}</p>`;
  });
});

document.querySelectorAll("[data-use]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-use]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#usageNote").textContent = usageText[button.dataset.use];
  });
});

document.querySelectorAll("[data-share]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-share]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#shareNote").textContent = shareText[button.dataset.share];
  });
});

document.querySelectorAll("[data-quality]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-quality]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#qualityNote").textContent = qualityText[button.dataset.quality];
  });
});

document.querySelector("[data-scroll-top]").addEventListener("click", () => {
  document.querySelector("#top").scrollIntoView({ behavior: "smooth" });
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const items = Object.values(cart);
  if (!items.length) {
    orderMessage.textContent = "購物車目前沒有商品，請先加入商品再送出訂單。";
    showToast("請先加入商品");
    return;
  }

  const data = new FormData(checkoutForm);
  const orderNo = `GR${Date.now().toString().slice(-7)}`;
  const summary = items
    .map((item) => `${products[item.id].name} x ${item.qty}`)
    .join("、");

  orderMessage.textContent = `訂單 ${orderNo} 已建立：${summary}，小計 ${formatPrice(
    cartSubtotal()
  )}。付款方式：${data.get("payment")}。`;
  cart = {};
  saveCart();
  renderCart();
  checkoutForm.reset();
  showToast("訂單摘要已建立");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) {
    closeCart();
  }
});

renderCart();
