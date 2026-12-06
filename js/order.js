/* Lé Chai — full menu (INR base prices) */
const rawMenuData = [
            { cat: "COLD COFFEE", items: [["Frappe", 140], ["Hazelnut Frappe", 140], ["Brownie Shots", 160], ["Irish Frappe", 160], ["Caramel Frappe", 160], ["Tiramisu", 160], ["Oreo Crunchy Frappe", 170], ["Hazelnut Chocolate Frappe", 170]] },
            { cat: "MILKSHAKES", items: [["Chikku", 90], ["Apple", 90], ["Papaya", 90], ["Shamam", 90], ["Anar", 80], ["Dates", 100], ["Mango Milkshake", 100], ["Avocado (Seasonal)", 100], ["Anjeer", 110], ["Cashew Nut Shake", 110], ["Dry Fruits Shake", 120]] },
            { cat: "FREAK SHAKES", items: [["Peanut Butter", 110], ["Oreo Bonanza", 120], ["White Fantasy", 150], ["Kitkat Chillers", 150], ["Choco Snicky", 150], ["Kept in Vanilla", 150], ["Ferraro Blaster", 160], ["Heavens Spider", 160], ["Dairy Fairy", 160], ["Killer Shake", 210], ["Browny Blaster Shake", 210]] },
            { cat: "FRUIT BOWL", items: [["Fruit Bowl", 100]] },
            { cat: "SIGNATURE SHAKES", items: [["Tender Coconut", 100], ["Guava", 100], ["Seedha Geedha", 110], ["Cocktail", 110]] },
            { cat: "SHARJAH SHAKES", items: [["Plain Sharjah", 50], ["Strawberry Sharjah", 70], ["Chocolate Sharjah", 70], ["Fruit Sharjah", 80], ["Dry Fruit Sharjah", 90], ["Special Sharjah", 110]] },
            { cat: "SIGNATURE COOLERS", items: [["Guava Salt", 140], ["Watermelon Spicy", 140], ["Tangy Litchi Cooler", 140], ["Green Apple Cucumber", 140], ["Passion Fruit Spicy Cooler", 140]] },
            { cat: "FRESH JUICES", items: [["Fresh Lime Juice", 50], ["Fresh Lime Soda", 50], ["Mint Lime Juice", 60], ["Mint Lime Soda", 60], ["Pineapple", 70], ["Mosambi", 70], ["Orange", 70], ["Watermelon", 70], ["Grapes", 70], ["Sunshine (Pineapple + Mint)", 80], ["Shamam", 80], ["Papaya", 80], ["Anar", 110]] },
            { cat: "AVIL MILKS", items: [["Avil Milk", 60], ["Special Avil Milk", 80]] },
            { cat: "FRIED CHICKEN MENU", items: [["Fried Chicken 1 Piece", 90], ["Snack Meal", 190], ["Bachelor Meal", 100], ["Dinner Meal", 360], ["Deluxe Meal", 540], ["Value Meal", 720], ["Family Meal", 1080], ["Party Meal", 2160]] },
            { cat: "CHAATS MENU", items: [["Pani Puri", 70], ["Dahi Puri", 80], ["Dahi Papdi", 80], ["Sev Puri", 80], ["Aloo Puri", 80], ["Bhel Puri", 80], ["Dahi Bhel Puri", 80], ["Masala Puri", 80], ["Pav Bhaji", 90], ["Cheese Pav Bhaji", 110], ["Special Papdi", 110], ["Chicken Keema Pav", 130], ["Chicken Golgappa", 130]] },
            { cat: "SOUPS", items: [["Cream of Garlic Soup (Veg)", 160], ["Cream of Garlic Soup (Non Veg)", 160], ["Manchow Soup (Veg)", 130], ["Manchow Soup (Non Veg)", 160], ["Hot & Sour Soup (Veg)", 140], ["Hot & Sour Soup (Non Veg)", 160], ["Sweet Corn Soup (Veg)", 140], ["Sweet Corn Soup (Non Veg)", 160], ["Cream of Mushroom Soup (Veg)", 150], ["Cream of Mushroom Soup (Non Veg)", 170]] },
            { cat: "STARTERS (NON VEG)", items: [["Chicken Nuggets", 110], ["Popcorn Chicken", 110], ["Overloaded Chicken French Fries", 220], ["Dynamite Chicken", 250], ["Chicken Strips", 250], ["Zinger Chicken Strips", 250], ["Signature Fries", 240]] },
            { cat: "STARTERS (VEG)", items: [["Bread Butter Jam", 70], ["French Fries", 100], ["Masala Fries", 120], ["Overloaded Cheesy French Fries", 200]] },
            { cat: "LASAGNA", items: [["Chicken Lasagna", 320]] },
            { cat: "PASTA (NON VEG)", items: [["Alfredo Chicken Pasta", 260], ["Pink Sauce Chicken Pasta", 270], ["Arrabiata Chicken Pasta", 300]] },
            { cat: "PASTA (VEG)", items: [["Alfredo Veg Pasta", 250], ["Pink Sauce Veg Pasta", 260]] },
            { cat: "SANDWICHES (NON VEG)", items: [["Chicken Sandwich", 140], ["Egg Chicken Sandwich", 150], ["Nuggets Sandwich", 160], ["Zinger Sandwich", 170], ["Chicken Cheese Sandwich", 170], ["Hawaiian Chicken Sandwich", 170], ["BBQ Chicken Sandwich", 170], ["Grilled Chicken Sandwich", 170], ["Peri Peri Grilled Chicken Sandwich", 170], ["Turkish Sandwich", 190]] },
            { cat: "SANDWICHES (VEG)", items: [["Veg Sandwich", 120], ["Veg Cheese Sandwich", 140], ["Cheese Corn Sandwich", 140], ["Mushroom Sandwich", 140]] },
            { cat: "CLUB SANDWICH", items: [["Veg Club", 200], ["Chicken Club", 220], ["Paneer Club", 230], ["Premium Club", 260], ["BBQ Club", 260], ["Zinger Club", 290], ["Chicken Steak Club", 320], ["Chef Special Jumbo", 370]] },
            { cat: "BURGERS (NON VEG)", items: [["Kid Burger", 100], ["Classic Chicken Burger", 120], ["Zinger Burger", 160], ["Chicken Steak Burger", 180], ["BBQ Chicken Burger", 180], ["Peri Peri Chicken Burger", 180], ["Chicken Cheese Burst Burger", 190], ["Chicken Double Burger", 200], ["Signature Burger", 230], ["Ham Burger", 240], ["Cheese Steak Burger", 340], ["Monster Burger", 380]] },
            { cat: "BURGERS (VEG)", items: [["Veg Classic Burger", 110], ["Mushroom Burger", 130], ["Cheese Corn Burger", 140]] },
            { cat: "SALADS", items: [["Green Salad", 90], ["Mexican Chicken Salad", 240]] },
            { cat: "MOMOS", items: [["Veg Fried Momos", 120], ["Chicken Steamed Momos", 130], ["Fried Chicken Momos", 130], ["Schezwan Momos", 150], ["Creamy Chicken Momos", 180]] },
            { cat: "WRAPS", items: [["Super Veggie Wrap", 110], ["Kathi Roll", 110], ["Chicken Wrap", 120], ["Egg Chicken Wrap", 130], ["Hawaiian Chicken Wrap", 130], ["Peri Peri Chicken Wrap", 130], ["Zinger Wrap", 150], ["BBQ Wrap", 150], ["Chicken Steak Wrap", 150], ["Big Fat Roll Wrap", 160]] },
            { cat: "PIZZA (NON VEG)", items: [["BBQ Chicken Pizza (Small)", 260], ["BBQ Chicken Pizza (Medium)", 320], ["Supreme Chicken Pizza (Small)", 330], ["Supreme Chicken Pizza (Medium)", 380], ["Peri Peri Chicken Pizza (Small)", 290], ["Peri Peri Chicken Pizza (Medium)", 330], ["Chicken Hawaiian Delight Pizza (Small)", 320], ["Chicken Hawaiian Delight Pizza (Medium)", 370], ["Mexican Chicken Pizza (Small)", 370], ["Mexican Chicken Pizza (Medium)", 420]] },
            { cat: "PIZZA (VEG)", items: [["Paneer Hawaiian Delight Pizza (Small)", 290], ["Paneer Hawaiian Delight Pizza (Medium)", 340], ["Margherita Pizza (Small)", 300], ["Margherita Pizza (Medium)", 350], ["Green Italian Pizza (Small)", 320], ["Green Italian Pizza (Medium)", 370], ["Sweet Corn Mania Pizza (Small)", 320], ["Sweet Corn Mania Pizza (Medium)", 370]] },
            { cat: "CHINESE STARTERS", items: [["Gobi Manchurian", 160], ["Hot Wings", 220], ["Chilli Chicken", 240], ["Dragon Chicken", 240], ["BBQ Wings", 250], ["Peri Peri Wings", 250], ["Chicken Lollipop", 250], ["Chicken Quesadilla", 270]] },
            { cat: "NOODLES", items: [["Veg Noodles", 150], ["Egg Noodles", 160], ["Veg Schezwan Noodles", 190], ["Chicken Noodles", 200], ["Chicken Schezwan Noodles", 240]] },
            { cat: "CHINESE RICE", items: [["Veg Fried Rice", 120], ["Veg Schezwan Fried Rice", 140], ["Egg Fried Rice", 140], ["Chicken Fried Rice", 170], ["Schezwan Chicken Rice", 190]] },
            { cat: "SIZZLERS", items: [["Smokey Burger Sizzler", 220], ["Classic Chicken Sizzler", 340], ["Caribbean Chicken Sizzler", 360], ["Chicken Satellite Sizzler", 420]] }
        ];

        
/* ================= Cart + Order (same logic as before, restyled) ================= */
const WA_NUMBER = "917892782154";
let cart = {};
let currentCategoryIndex = 0;
let currentCountry = 'India';

const countryData = {
  "India": { branches: ["Bangalore", "Kochi", "Trivandrum", "Trissur", "Chennai", "Mangalore"], symbol: "₹", rate: 1 },
  "UAE": { branches: ["Dubai Karama", "Deira", "Abu Dhabi", "Sharjah"], symbol: "AED", rate: 0.044 },
  "Saudi Arabia": { branches: ["Jeddah", "Makkah", "Madinah", "Dammam", "Riyadh"], symbol: "SAR", rate: 0.044 },
  "Qatar": { branches: ["Doha"], symbol: "QAR", rate: 0.043 },
  "Bahrain": { branches: ["Manama"], symbol: "BHD", rate: 0.0045 }
};

function formatPrice(inrPrice) {
  const data = countryData[currentCountry] || countryData["India"];
  const localPrice = inrPrice * data.rate;
  if (currentCountry === 'India') return localPrice;
  if (currentCountry === 'Bahrain') return localPrice.toFixed(3);
  return Math.ceil(localPrice).toFixed(2);
}

function showToast(msg) {
  const t = document.getElementById('toastNotification');
  document.getElementById('toastMessage').innerText = msg;
  t.classList.add('on');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('on'), 2600);
}

function cartCount() { return Object.values(cart).reduce((s, i) => s + i.qty, 0); }

function syncCartUI() {
  const c = document.getElementById('cartCount');
  if (!c) return;
  c.textContent = cartCount();
  c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
}

function openOrderModal() {
  document.getElementById('orderModal').classList.add('active');
  document.body.classList.add('lock');
  if (!document.getElementById('step2').classList.contains('active')) goToStep(1);
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('active');
  document.body.classList.remove('lock');
}

function handleCountryChange() {
  const country = document.getElementById('orderCountry').value;
  const branchContainer = document.getElementById('branchContainer');
  const branchSelect = document.getElementById('orderBranch');

  if (currentCountry !== (country || 'India')) {
    if (Object.keys(cart).length > 0) {
      showToast('Country changed. Cart has been reset for new pricing.');
      cart = {};
      syncCartUI();
    }
    currentCountry = country || 'India';
    updateCartTotal();
    if (document.getElementById('step2').classList.contains('active')) selectCategory(currentCategoryIndex);
  }

  branchSelect.innerHTML = '<option value="" disabled selected>Choose a branch</option>';
  if (country && countryData[country]) {
    branchContainer.style.display = 'block';
    countryData[country].branches.forEach(b => {
      const o = document.createElement('option'); o.value = b; o.textContent = b; branchSelect.appendChild(o);
    });
  } else {
    branchContainer.style.display = 'none';
  }
}

function handleTypeChange() {
  const type = document.getElementById('orderType').value;
  const addr = document.getElementById('addressContainer');
  const table = document.getElementById('tableContainer');
  if (type === 'Delivery') {
    addr.style.display = 'block'; table.style.display = 'none'; document.getElementById('orderTable').value = '';
  } else if (type === 'Dine In') {
    table.style.display = 'block'; addr.style.display = 'none'; document.getElementById('orderAddress').value = '';
  } else {
    addr.style.display = 'none'; table.style.display = 'none';
    document.getElementById('orderAddress').value = ''; document.getElementById('orderTable').value = '';
  }
}

function validateStep1() {
  const v = id => document.getElementById(id).value;
  if (!v('orderName').trim()) { showToast('Please enter your Name'); return false; }
  if (!v('orderCountry')) { showToast('Please select a Country'); return false; }
  if (!v('orderBranch')) { showToast('Please select a Branch'); return false; }
  if (!v('orderType')) { showToast('Please select an Order Type'); return false; }
  if (v('orderType') === 'Delivery' && !v('orderAddress').trim()) { showToast('Please enter your Delivery Address'); return false; }
  if (v('orderType') === 'Dine In' && !v('orderTable').trim()) { showToast('Please enter your Table Number'); return false; }
  return true;
}

function goToStep(step) {
  if (step === 2 && !validateStep1()) return;
  document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
  document.getElementById('step' + step).classList.add('active');
  document.getElementById('modalStepIndicator').innerText = ["Step 1 of 2: Details", "Step 2 of 2: Menu Selection"][step - 1];
  if (step === 2) { renderCategories(); selectCategory(currentCategoryIndex); updateCartTotal(); }
}

function renderCategories() {
  const nav = document.getElementById('categoryNav');
  nav.innerHTML = '';
  rawMenuData.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'cat-btn' + (i === currentCategoryIndex ? ' active' : '');
    b.innerText = c.cat;
    b.onclick = () => selectCategory(i);
    nav.appendChild(b);
  });
}

function esc(s) { return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }

function selectCategory(index) {
  currentCategoryIndex = index;
  renderCategories();
  const active = document.querySelector('#categoryNav .cat-btn.active');
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  const data = rawMenuData[index];
  document.getElementById('currentCategoryTitle').innerText = data.cat;
  const box = document.getElementById('menuItemsContainer');
  box.innerHTML = '';
  const sym = (countryData[currentCountry] || countryData["India"]).symbol;

  data.items.forEach(([name, price]) => {
    const qty = cart[name] ? cart[name].qty : 0;
    const n = esc(name);
    const controls = qty === 0
      ? `<button class="mi-plus" onclick="updateCart('${n}', ${price}, 1)" aria-label="Add">+</button>`
      : `<div class="mi-qty"><button onclick="updateCart('${n}', ${price}, -1)">−</button><span>${qty}</span><button onclick="updateCart('${n}', ${price}, 1)">+</button></div>`;
    const d = document.createElement('div');
    d.className = 'mi';
    d.innerHTML = `<div><h4>${name}</h4><p>${sym} ${formatPrice(price)}</p></div><div>${controls}</div>`;
    box.appendChild(d);
  });
}

function updateCart(name, price, change) {
  if (!cart[name]) cart[name] = { price: price, qty: 0 };
  cart[name].qty += change;
  if (cart[name].qty <= 0) delete cart[name];
  if (document.getElementById('step2').classList.contains('active')) selectCategory(currentCategoryIndex);
  updateCartTotal();
  syncCartUI();
}

function updateCartTotal() {
  let total = 0;
  for (const k in cart) total += cart[k].price * cart[k].qty;
  const sym = (countryData[currentCountry] || countryData["India"]).symbol;
  document.getElementById('cartTotalUI').innerText = `${sym} ${formatPrice(total)}`;
}

function confirmOrder() {
  if (Object.keys(cart).length === 0) { showToast('Cart is empty! Please add items.'); return; }
  const v = id => document.getElementById(id).value;
  const name = v('orderName'), country = v('orderCountry'), branch = v('orderBranch'), type = v('orderType');
  const address = v('orderAddress'), table = v('orderTable'), paymentMethod = v('orderPayment');
  const sym = (countryData[country] || countryData["India"]).symbol;
  const orderNum = 'LC-' + Math.floor(100000 + Math.random() * 900000);

  let total = 0, itemsText = '';
  for (const k in cart) {
    const it = cart[k];
    itemsText += `${it.qty}x ${k} - ${sym} ${formatPrice(it.price * it.qty)}\n`;
    total += it.price * it.qty;
  }

  let m = `*New Order from Lé Chai*\n*Order No:* ${orderNum}\n--------------------------\n`;
  m += `*Name:* ${name}\n*Country:* ${country}\n*Branch:* ${branch}\n*Order Type:* ${type}\n`;
  if (type === 'Delivery') m += `*Delivery Address:* ${address}\n`;
  if (type === 'Dine In') m += `*Table Number:* ${table}\n`;
  m += `--------------------------\n*Order Summary:*\n${itemsText}--------------------------\n`;
  m += `*Total Amount:* ${sym} ${formatPrice(total)}\n*Payment Mode:* ${paymentMethod}\n`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(m)}`, '_blank');

  closeOrderModal();
  cart = {}; updateCartTotal(); syncCartUI();
  ['orderName', 'orderCountry', 'orderBranch', 'orderType', 'orderAddress', 'orderTable'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('orderPayment').value = 'Cash';
  currentCountry = 'India';
  handleCountryChange(); handleTypeChange();
  goToStep(1);
}

/* Contact form → WhatsApp (+ email fallback, as before) */
function handleFormSubmit(event) {
  event.preventDefault();
  const v = id => document.getElementById(id).value;
  const name = v('formName'), phone = v('formPhone'), email = v('formEmail'), city = v('formCity'), message = v('formMessage');
  const text = `Hello I am interested in Le Chai.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*City:* ${city}\n*Message:* ${message}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCity: ${city}\n\nMessage:\n${message}`);
  setTimeout(() => {
    window.location.href = `mailto:info@niyazio.com?subject=${encodeURIComponent('New Enquiry from ' + name)}&body=${body}`;
    document.getElementById('contactForm').reset();
  }, 500);
}
