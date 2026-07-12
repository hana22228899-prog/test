/**
 * Dashboard logic for Director and Manager
 */

const dashboard = {
  loadDirectorData() {
    const sales = Store.get('sales');
    const products = Store.get('products');
    
    // Calculate total sales
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    document.getElementById('dir-total-sales').textContent = `$${totalSales.toFixed(2)}`;

    // Calculate total inventory value
    const totalInv = products.reduce((sum, p) => sum + (p.costPrice * p.quantity), 0);
    document.getElementById('dir-inventory-value').textContent = `$${totalInv.toFixed(2)}`;

    // Populate recent sales table
    const tbody = document.getElementById('dir-sales-table');
    tbody.innerHTML = '';
    
    const recentSales = sales.slice(-5).reverse(); // Last 5
    if (recentSales.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="text-center">No sales recorded yet.</td></tr>';
      return;
    }

    recentSales.forEach(sale => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${sale.receiptNo}</td>
        <td>${sale.branch}</td>
        <td>${new Date(sale.timestamp).toLocaleString()}</td>
        <td style="font-weight: bold; color: var(--success);">$${sale.total.toFixed(2)}</td>
      `;
      tbody.appendChild(tr);
    });
  },

  loadManagerData() {
    const sales = Store.get('sales');
    const products = Store.get('products');
    const user = Store.getCurrentUser();

    // Filter sales for this branch, today
    const today = new Date().toDateString();
    const branchSales = sales.filter(s => s.branch === user.branch && new Date(s.timestamp).toDateString() === today);
    const dailySales = branchSales.reduce((sum, s) => sum + s.total, 0);
    document.getElementById('mgr-daily-sales').textContent = `$${dailySales.toFixed(2)}`;

    document.getElementById('mgr-total-products').textContent = products.length;

    // Calculate Low Stock Alerts
    const lowStockProducts = products.filter(p => p.quantity <= p.reorderLevel);
    document.getElementById('mgr-low-stock').textContent = lowStockProducts.length;

    // Populate inventory overview table
    const categories = Store.get('categories');
    const getCategoryName = (id) => {
      const c = categories.find(cat => cat.id == id);
      return c ? c.name : 'Unknown';
    };

    const tbody = document.getElementById('mgr-inventory-table');
    tbody.innerHTML = '';

    // Show up to 5 items, prioritize low stock
    const sortedProducts = products.sort((a, b) => a.quantity - b.quantity).slice(0, 5);

    sortedProducts.forEach(p => {
      let statusBadge = '';
      if (p.quantity === 0) {
        statusBadge = '<span class="badge badge-danger">Out of Stock</span>';
      } else if (p.quantity <= p.reorderLevel) {
        statusBadge = '<span class="badge badge-warning">Low Stock</span>';
      } else {
        statusBadge = '<span class="badge badge-success">In Stock</span>';
      }

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.name}</td>
        <td>${getCategoryName(p.categoryId)}</td>
        <td style="font-weight: 600;">${p.quantity}</td>
        <td>${statusBadge}</td>
      `;
      tbody.appendChild(tr);
    });
  }
};
