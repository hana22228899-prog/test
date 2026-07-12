/**
 * Inventory Module for Manager
 */

const inventory = {
  init() {
    this.renderTable();
  },

  renderTable() {
    const products = Store.get('products');
    const categories = Store.get('categories');
    
    const getCategoryName = (id) => {
      const c = categories.find(cat => cat.id == id);
      return c ? c.name : 'Unknown';
    };

    const tbody = document.getElementById('inventory-table');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    products.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>PROD-${p.id}</td>
        <td style="font-weight: 600;">${p.name}</td>
        <td>${getCategoryName(p.categoryId)}</td>
        <td>$${p.sellingPrice.toFixed(2)}</td>
        <td style="color: ${p.quantity <= p.reorderLevel ? 'var(--danger)' : 'inherit'}; font-weight: bold;">
          ${p.quantity}
        </td>
        <td>${p.reorderLevel}</td>
        <td>
          <button class="btn btn-sm" style="background: var(--bg-main); border: 1px solid var(--border-color);" onclick="inventory.editProduct(${p.id})">Edit</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  },

  showProductModal() {
    // Basic modal implementation for adding a product
    const name = prompt("Enter Product Name:");
    if (!name) return;
    
    const price = parseFloat(prompt("Enter Selling Price:", "0.00"));
    if (isNaN(price)) return alert("Invalid price.");

    const qty = parseInt(prompt("Enter Initial Quantity:", "0"));
    if (isNaN(qty)) return alert("Invalid quantity.");

    const products = Store.get('products');
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 101;

    const newProduct = {
      id: newId,
      categoryId: 1, // Default to first category for prototype
      name: name,
      costPrice: price * 0.7, // Simulated
      sellingPrice: price,
      quantity: qty,
      reorderLevel: 10,
      status: 'Active',
      barcodes: [`${Date.now()}`]
    };

    products.push(newProduct);
    Store.save('products', products);
    this.renderTable();
    alert("Product added successfully!");
  },

  showProcurementModal() {
    // Select product ID
    const productId = parseInt(prompt("Enter Product ID to restock (e.g., 101):"));
    if (isNaN(productId)) return;

    const products = Store.get('products');
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return alert("Product not found.");
    }

    const qty = parseInt(prompt(`Restocking ${products[productIndex].name}. Enter quantity received:`));
    if (isNaN(qty) || qty <= 0) return alert("Invalid quantity.");

    // Update stock
    products[productIndex].quantity += qty;
    Store.save('products', products);
    
    // Record procurement
    const procurements = Store.get('procurements');
    procurements.push({
      id: Date.now(),
      productId: productId,
      quantity: qty,
      timestamp: new Date().toISOString(),
      user: Store.getCurrentUser().username
    });
    Store.save('procurements', procurements);

    this.renderTable();
    alert("Procurement recorded and stock updated!");
  },

  editProduct(id) {
    alert(`Editing functionality for PROD-${id} will open a detail view.`);
  }
};
