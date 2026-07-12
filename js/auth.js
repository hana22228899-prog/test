/**
 * Authentication Module
 */

const auth = {
  init() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.login();
      });
    }
  },

  login() {
    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;

    const users = Store.get('users');
    const user = users.find(u => u.username === usernameInput && u.password === passwordInput);

    if (user) {
      Store.setCurrentUser(user);
      app.login(user); // Triggers app UI transition
    } else {
      alert('Invalid username or password');
    }
  },

  logout() {
    Store.setCurrentUser(null);
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    app.showLogin();
  }
};

// Initialize auth immediately after loading
document.addEventListener('DOMContentLoaded', () => {
  auth.init();
});
