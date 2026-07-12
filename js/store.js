/**
 * Mock Database using LocalStorage
 * Seeds initial data if empty.
 */

const Store = {
  init() {
    if (!localStorage.getItem('csrms_users')) {
      this.seedData();
    }
  },

  seedData() {
    const users = [
      { id: 1, username: 'director', password: 'password', role: 'Director', name: 'John Doe', branch: 'All' },
      { id: 2, username: 'manager', password: 'password', role: 'Manager', name: 'Jane Smith', branch: 'Downtown Branch' },
      { id: 3, username: 'agent', password: 'password', role: 'Sales Agent', name: 'Mike Ross', branch: 'Downtown Branch' }
    ];
    
    const categories = [
      { id: 1, name: 'Beverages', status: 'Active' },
      { id: 2, name: 'Snacks', status: 'Active' },
      { id: 3, name: 'Groceries', status: 'Active' }
    ];

    const products = [
      { id: 101, categoryId: 1, name: 'Cola 500ml', costPrice: 0.50, sellingPrice: 1.50, quantity: 50, reorderLevel: 20, status: 'Active', barcodes: ['123456789012'] },
      { id: 102, categoryId: 2, name: 'Potato Chips', costPrice: 0.80, sellingPrice: 2.00, quantity: 15, reorderLevel: 20, status: 'Active', barcodes: ['987654321098'] },
      { id: 103, categoryId: 3, name: 'White Bread', costPrice: 1.00, sellingPrice: 2.50, quantity: 5, reorderLevel: 10, status: 'Active', barcodes: ['456123789012'] }
    ];

    const sales = []; // Empty initially
    const procurements = []; // Empty initially

    localStorage.setItem('csrms_users', JSON.stringify(users));
    localStorage.setItem('csrms_categories', JSON.stringify(categories));
    localStorage.setItem('csrms_products', JSON.stringify(products));
    localStorage.setItem('csrms_sales', JSON.stringify(sales));
    localStorage.setItem('csrms_procurements', JSON.stringify(procurements));
  },

  get(key) {
    return JSON.parse(localStorage.getItem(`csrms_${key}`)) || [];
  },

  save(key, data) {
    localStorage.setItem(`csrms_${key}`, JSON.stringify(data));
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('csrms_current_user'));
  },

  setCurrentUser(user) {
    if (user) {
      localStorage.setItem('csrms_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('csrms_current_user');
    }
  }
};

// Initialize store immediately
Store.init();
