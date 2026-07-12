/**
 * Main Application logic, routing, and initialization
 */

const app = {
  init() {
    // Check if user is logged in
    const user = Store.getCurrentUser();
    if (user) {
      this.login(user);
    } else {
      this.showLogin();
    }

    // Attach global logout listener
    document.getElementById('btn-logout').addEventListener('click', () => {
      auth.logout();
    });
  },

  showLogin() {
    document.getElementById('app-layout').classList.add('hidden');
    document.getElementById('login-view').classList.remove('hidden');
    document.getElementById('login-view').classList.add('active');
  },

  login(user) {
    document.getElementById('login-view').classList.remove('active');
    document.getElementById('login-view').classList.add('hidden');
    
    document.getElementById('app-layout').classList.remove('hidden');
    
    // Set User Info in Header
    document.getElementById('user-role-display').textContent = user.role;
    document.getElementById('user-name-display').textContent = user.name;

    this.renderSidebar(user.role);
    
    // Default Route based on role
    if (user.role === 'Director') {
      this.navigate('director-dashboard');
    } else if (user.role === 'Manager') {
      this.navigate('manager-dashboard');
    } else if (user.role === 'Sales Agent') {
      this.navigate('pos');
    }
  },

  renderSidebar(role) {
    const navMenu = document.getElementById('nav-menu');
    navMenu.innerHTML = ''; // Clear existing

    const addNavItem = (id, icon, text, view) => {
      const item = document.createElement('div');
      item.className = 'nav-item';
      item.id = `nav-${id}`;
      item.innerHTML = `<i class="fa-solid ${icon}"></i> ${text}`;
      item.addEventListener('click', () => this.navigate(view));
      navMenu.appendChild(item);
    };

    if (role === 'Director') {
      addNavItem('dir-dash', 'fa-chart-line', 'Dashboard', 'director-dashboard');
      addNavItem('dir-reports', 'fa-file-invoice', 'Reports', 'director-dashboard'); // Simplified for prototype
    } else if (role === 'Manager') {
      addNavItem('mgr-dash', 'fa-chart-pie', 'Dashboard', 'manager-dashboard');
      addNavItem('mgr-inv', 'fa-box-open', 'Inventory', 'inventory');
      addNavItem('mgr-reports', 'fa-file-lines', 'Reports', 'manager-dashboard');
    } else if (role === 'Sales Agent') {
      addNavItem('agent-pos', 'fa-cash-register', 'Point of Sale', 'pos');
    }
  },

  navigate(viewId) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    let activeNavId = null;
    let pageTitle = 'Dashboard';

    if (viewId === 'director-dashboard') {
      activeNavId = 'nav-dir-dash';
      pageTitle = 'Director Dashboard';
      dashboard.loadDirectorData();
    } else if (viewId === 'manager-dashboard') {
      activeNavId = 'nav-mgr-dash';
      pageTitle = 'Manager Dashboard';
      dashboard.loadManagerData();
    } else if (viewId === 'pos') {
      activeNavId = 'nav-agent-pos';
      pageTitle = 'Point of Sale';
      pos.init();
    } else if (viewId === 'inventory') {
      activeNavId = 'nav-mgr-inv';
      pageTitle = 'Inventory Management';
      inventory.init();
    }

    if (activeNavId && document.getElementById(activeNavId)) {
      document.getElementById(activeNavId).classList.add('active');
    }

    document.getElementById('current-page-title').textContent = pageTitle;

    // Hide all views
    document.querySelectorAll('.view-section').forEach(el => {
      el.classList.remove('active');
    });

    // Show selected view
    const viewEl = document.getElementById(`view-${viewId}`);
    if (viewEl) {
      viewEl.classList.add('active');
    }
  }
};

// Start app on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
