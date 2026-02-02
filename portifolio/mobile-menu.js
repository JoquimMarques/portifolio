// ===== MOBILE MENU JAVASCRIPT =====

class MobileMenu {
  constructor() {
    this.isOpen = false;
    this.menuToggle = null;
    this.navList = null;
    this.init();
  }

  init() {
    this.menuToggle = document.querySelector('.mobile-menu-toggle');
    this.navList = document.querySelector('.nav-list');
    
    if (this.menuToggle && this.navList) {
      this.setupEventListeners();
    }
  }

  setupEventListeners() {
    // Toggle menu on button click
    this.menuToggle.addEventListener('click', () => {
      this.toggleMenu();
    });

    // Close menu when clicking on nav links
    this.navList.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav-link')) {
        this.closeMenu();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (this.isOpen && !this.menuToggle.contains(e.target) && !this.navList.contains(e.target)) {
        this.closeMenu();
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeMenu();
      }
    });

    // Close menu on window resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && this.isOpen) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
    
    // Update ARIA attributes
    this.menuToggle.setAttribute('aria-expanded', this.isOpen);
    
    // Toggle classes
    this.menuToggle.classList.toggle('active');
    this.navList.classList.toggle('mobile-open');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = this.isOpen ? 'hidden' : '';
    
    // Add animation classes
    if (this.isOpen) {
      this.navList.style.animation = 'slideInDown 0.3s ease-out';
    } else {
      this.navList.style.animation = 'slideOutUp 0.3s ease-out';
    }
  }

  closeMenu() {
    if (!this.isOpen) return;
    
    this.isOpen = false;
    
    // Update ARIA attributes
    this.menuToggle.setAttribute('aria-expanded', 'false');
    
    // Remove classes
    this.menuToggle.classList.remove('active');
    this.navList.classList.remove('mobile-open');
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // Add close animation
    this.navList.style.animation = 'slideOutUp 0.3s ease-out';
  }

  openMenu() {
    if (this.isOpen) return;
    
    this.isOpen = true;
    
    // Update ARIA attributes
    this.menuToggle.setAttribute('aria-expanded', 'true');
    
    // Add classes
    this.menuToggle.classList.add('active');
    this.navList.classList.add('mobile-open');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Add open animation
    this.navList.style.animation = 'slideInDown 0.3s ease-out';
  }
}

// Initialize mobile menu when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Only initialize if not already handled by modern-portfolio.js
  if (!window.portfolioApp) {
    new MobileMenu();
  }
});

// Add CSS animations if not already present
if (!document.querySelector('#mobile-menu-styles')) {
  const style = document.createElement('style');
  style.id = 'mobile-menu-styles';
  style.textContent = `
    @keyframes slideInDown {
      from {
        transform: translateY(-100%);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    @keyframes slideOutUp {
      from {
        transform: translateY(0);
        opacity: 1;
      }
      to {
        transform: translateY(-100%);
        opacity: 0;
      }
    }

    .nav-list.mobile-open {
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: #181c2a;
           border-radius: 30px;
      padding: 80px 0 20px 0;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      animation: slideInDown 0.3s ease-out;
      gap: 0;
    }

    .nav-list.mobile-open li {
      width: 100%;
      margin: 0;
           border-radius: 100px;
    
    }

    .nav-list.mobile-open .mobile-menu-link,
    .nav-list.mobile-open a {
      width: 100%;
      display: block;
      padding: 1.2rem 0;
      text-align: center;
      border-radius: 50px;
      color: #fff;
      background: none;
      border: none;
      font-size: 1.2rem;
      font-weight: 600;
      text-decoration: none;
      transition: background 0.2s, color 0.2s;
      border-radius: 0;
    }

    .nav-list.mobile-open .mobile-menu-link:hover,
    .nav-list.mobile-open a:hover {
      background: #2a2f4a;
      color: #a7bfff;
    }

    .mobile-menu-toggle.active .hamburger-line:nth-child(1) {
      transform: rotate(45deg) translate(5px, 5px);
    }

    .mobile-menu-toggle.active .hamburger-line:nth-child(2) {
      opacity: 0;
    }

    .mobile-menu-toggle.active .hamburger-line:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -6px);
    }

    @media (max-width: 768px) {
      .nav-list {
        display: none;
          
      }
      
      .nav-list.mobile-open {
        display: flex;
      }
    }
  `;
  document.head.appendChild(style);
}
