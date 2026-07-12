/**
 * Point of Sale Module
 */

const pos = {
  cart: [],

  init() {
    this.cart = [];
    this.renderProducts();
    this.renderCart();

    // Setup search listener
    const searchInput = document.getElementById('pos-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.renderProducts(e.target.value));
    }
  },

  renderProducts(query = '') {
    const products = Store.get('products');
    const container = document.getElementById('pos-product-list');
    if (!container) return;
    
    container.innerHTML = '';

    const lowerQuery = query.toLowerCase();
    
    products.forEach(p => {
      // Filter out of stock
      if (p.quantity <= 0) return;

      // Filter by search query
      if (query && !p.name.toLowerCase().includes(lowerQuery) && !p.barcodes.includes(query)) {
        return;
      }

      const card = document.createElement('div');
      card.className = 'stat-card';
      card.style.cursor = 'pointer';
      card.style.padding = '1rem';
      card.onclick = () => this.addToCart(p);

      card.innerHTML = `
        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--primary-color);">${p.name}</div>
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
          <span style="color: var(--success); font-weight: bold;">$${p.sellingPrice.toFixed(2)}</span>
          <span style="color: var(--text-muted);">Stock: ${p.quantity}</span>
        </div>
      `;
      container.appendChild(card);
    });
  },

  addToCart(product) {
    const existing = this.cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.qty >= product.quantity) {
        alert("Cannot add more than available stock.");
        return;
      }
      existing.qty++;
    } else {
      this.cart.push({ ...product, qty: 1 });
    }
    this.renderCart();
  },

  removeFromCart(index) {
    this.cart.splice(index, 1);
    this.renderCart();
  },

  renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('pos-total');
    
    if (this.cart.length === 0) {
      container.innerHTML = '<p class="text-muted" style="text-align: center; margin-top: 2rem;">Cart is empty</p>';
      totalEl.textContent = '$0.00';
      return;
    }

    container.innerHTML = '';
    let total = 0;

    this.cart.forEach((item, index) => {
      const itemTotal = item.qty * item.sellingPrice;
      total += itemTotal;

      const div = document.createElement('div');
      div.style.display = 'flex';
      div.style.justifyContent = 'space-between';
      div.style.alignItems = 'center';
      div.style.padding = '0.5rem 0';
      div.style.borderBottom = '1px solid var(--border-color)';
      
      div.innerHTML = `
        <div style="flex: 1;">
          <div style="font-weight: 600;">${item.name}</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${item.qty} x $${item.sellingPrice.toFixed(2)}</div>
        </div>
        <div style="font-weight: bold;">$${itemTotal.toFixed(2)}</div>
        <button onclick="pos.removeFromCart(${index})" style="background: none; border: none; color: var(--danger); margin-left: 10px; cursor: pointer;">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;
      container.appendChild(div);
    });

    totalEl.textContent = `$${total.toFixed(2)}`;
  },

  checkout() {
    if (this.cart.length === 0) {
      alert("Cart is empty.");
      return;
    }

    // Process sale
    const products = Store.get('products');
    let total = 0;

    // Deduct stock
    this.cart.forEach(cartItem => {
      const pIndex = products.findIndex(p => p.id === cartItem.id);
      if (pIndex !== -1) {
        products[pIndex].quantity -= cartItem.qty;
      }
      total += (cartItem.qty * cartItem.sellingPrice);
    });

    Store.save('products', products);

    // Save receipt
    const user = Store.getCurrentUser();
    const sales = Store.get('sales');
    const receiptNo = 'R' + Date.now().toString().slice(-6);

    const saleRecord = {
      receiptNo,
      branch: user.branch,
      agent: user.name,
      items: this.cart,
      total: total,
      timestamp: new Date().toISOString()
    };

    sales.push(saleRecord);
    Store.save('sales', sales);

    alert(`Sale completed successfully!\nReceipt: ${receiptNo}\nTotal: $${total.toFixed(2)}`);
    
    // Reset pos
    this.init();
  }
};
