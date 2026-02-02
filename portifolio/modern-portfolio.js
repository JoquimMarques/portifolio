// ===== MODERN PORTFOLIO JAVASCRIPT =====

class PortfolioApp {
  constructor() {
    this.currentSection = 'home';
    this.isMenuOpen = false;
    this.typingInterval = null;
    this.isTypingActive = false;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupIntersectionObserver();
    this.setupTypingEffect();
    this.setupSmoothScrolling();
    this.setupFormValidation();
    this.setupThemeToggle();
    this.setupLazyLoading();
  }

  setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-list a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        this.navigateToSection(targetId);
        this.updateActiveNav(targetId);
      });
    });

    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
      mobileMenuToggle.addEventListener('click', () => {
        this.toggleMobileMenu();
      });
    }

    // Projects toggle
    const toggleButton = document.getElementById('toggleButton');
    if (toggleButton) {
      toggleButton.addEventListener('click', () => {
        this.toggleProjects();
      });
    }

    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        this.handleFormSubmit(e);
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      this.handleKeyboardNavigation(e);
    });

    // Scroll events
    window.addEventListener('scroll', this.throttle(() => {
      this.handleScroll();
    }, 100));

    // Resize events
    window.addEventListener('resize', this.debounce(() => {
      this.handleResize();
    }, 250));
  }

  navigateToSection(sectionId) {
    // Stop typing effect if currently active
    this.stopTypingEffect();
    
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
      section.classList.remove('active');
      section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      section.style.opacity = '0';
      section.style.transform = 'translateY(20px)';
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      targetSection.classList.add('active');
      
      setTimeout(() => {
        targetSection.style.opacity = '1';
        targetSection.style.transform = 'translateY(0)';
      }, 10);
      
      this.currentSection = sectionId;
      
      // Start typing effect if navigating to home section
      if (sectionId === 'home') {
        setTimeout(() => {
          this.startTypingEffect();
        }, 500); // Wait for transition to complete
      }
      
      // Close mobile menu if open
      if (this.isMenuOpen) {
        this.toggleMobileMenu();
      }
    }
  }

  updateActiveNav(targetId) {
    document.querySelectorAll('.nav-list a').forEach(link => {
      link.classList.remove('active');
      link.setAttribute('aria-current', 'false');
    });
    
    const activeLink = document.querySelector(`.nav-list a[href="#${targetId}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
      activeLink.setAttribute('aria-current', 'page');
    }
  }

  toggleMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    this.isMenuOpen = !this.isMenuOpen;
    
    mobileMenuToggle.setAttribute('aria-expanded', this.isMenuOpen);
    navList.classList.toggle('mobile-open');
    mobileMenuToggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  }

  toggleProjects() {
    const toggleButton = document.getElementById('toggleButton');
    const hiddenProjects = document.querySelectorAll('.project-card.hidden');
    const buttonText = toggleButton.querySelector('.button-text');
    const chevron = toggleButton.querySelector('.fa-chevron-down');
    
    const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
    
    hiddenProjects.forEach(project => {
      project.classList.toggle('hidden');
    });
    
    toggleButton.setAttribute('aria-expanded', !isExpanded);
    buttonText.textContent = isExpanded ? 'Ver Mais Projetos' : 'Ver Menos Projetos';
    
    if (chevron) {
      chevron.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
    }
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          
          // Add stagger effect for multiple elements
          const siblings = Array.from(entry.target.parentNode.children);
          const index = siblings.indexOf(entry.target);
          entry.target.style.animationDelay = `${index * 0.1}s`;
        }
      });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.skill-card, .project-card, .contact-method').forEach(element => {
      observer.observe(element);
    });
  }

  setupTypingEffect() {
    // Initialize typing effect variables
    this.typedTextElement = document.getElementById('typed-text');
    this.typingTexts = [
      'Olá, Seja Bem-Vindo!',
      'Criador de experiências digitais!',
      'Apaixonado por Tecnologia!'
    ];
    this.typingTextIndex = 0;
    this.typingCharIndex = 0;
    this.typingIsDeleting = false;
    this.typingSpeed = 100;
    
    // Start typing effect if we're on home section
    if (this.currentSection === 'home') {
      setTimeout(() => {
        this.startTypingEffect();
      }, 1000);
    }
  }

  startTypingEffect() {
    if (!this.typedTextElement || this.isTypingActive) return;
    
    this.isTypingActive = true;
    this.typeText();
  }

  stopTypingEffect() {
    this.isTypingActive = false;
    if (this.typingInterval) {
      clearTimeout(this.typingInterval);
      this.typingInterval = null;
    }
  }

  typeText() {
    if (!this.isTypingActive || !this.typedTextElement) return;
    
    const currentText = this.typingTexts[this.typingTextIndex];
    
    if (this.typingIsDeleting) {
      this.typedTextElement.textContent = currentText.substring(0, this.typingCharIndex - 1);
      this.typingCharIndex--;
      this.typingSpeed = 50;
    } else {
      this.typedTextElement.textContent = currentText.substring(0, this.typingCharIndex + 1);
      this.typingCharIndex++;
      this.typingSpeed = 100;
    }

    if (!this.typingIsDeleting && this.typingCharIndex === currentText.length) {
      this.typingSpeed = 2000;
      this.typingIsDeleting = true;
    } else if (this.typingIsDeleting && this.typingCharIndex === 0) {
      this.typingIsDeleting = false;
      this.typingTextIndex = (this.typingTextIndex + 1) % this.typingTexts.length;
      this.typingSpeed = 500;
    }

    this.typingInterval = setTimeout(() => {
      this.typeText();
    }, this.typingSpeed);
  }

  setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          this.navigateToSection(targetId);
          this.updateActiveNav(targetId);
        }
      });
    });
  }

  setupFormValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
      
      input.addEventListener('input', () => {
        this.clearFieldError(input);
      });
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name');
    const errorElement = field.parentNode.querySelector('.error-message');
    
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
      case 'name':
        if (!value) {
          errorMessage = 'Nome é obrigatório';
          isValid = false;
        } else if (value.length < 2) {
          errorMessage = 'Nome deve ter pelo menos 2 caracteres';
          isValid = false;
        }
        break;
        
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          errorMessage = 'E-mail é obrigatório';
          isValid = false;
        } else if (!emailRegex.test(value)) {
          errorMessage = 'E-mail inválido';
          isValid = false;
        }
        break;
        
      case 'message':
        if (!value) {
          errorMessage = 'Mensagem é obrigatória';
          isValid = false;
        } else if (value.length < 10) {
          errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
          isValid = false;
        }
        break;
    }

    if (!isValid) {
      field.classList.add('error');
      if (errorElement) {
        errorElement.textContent = errorMessage;
      }
    } else {
      field.classList.remove('error');
      if (errorElement) {
        errorElement.textContent = '';
      }
    }

    return isValid;
  }

  clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
      errorElement.textContent = '';
    }
  }

  handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();
    
    // Validate all fields
    const inputs = form.querySelectorAll('input, textarea');
    let isFormValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });
    
    if (!isFormValid) {
      this.showNotification('Por favor, corrija os erros no formulário', 'error');
      return;
    }
    
    // Create mailto link
    const subject = encodeURIComponent('Contato do Portfólio');
    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\nMensagem: ${message}`);
    const mailtoLink = `mailto:nelsonmarquesj55@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    this.showNotification('Redirecionando para o cliente de e-mail...', 'success');
    
    // Reset form
    form.reset();
  }

  setupThemeToggle() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add('dark-theme');
    }
    
    // Listen for changes in system theme preference
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        document.documentElement.classList.toggle('dark-theme', e.matches);
      }
    });
  }

  setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => imageObserver.observe(img));
    }
  }

  handleKeyboardNavigation(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape' && this.isMenuOpen) {
      this.toggleMobileMenu();
    }
    
    // Arrow keys for section navigation
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const sections = ['home', 'sobre', 'habilidades', 'projectos', 'contacto'];
      const currentIndex = sections.indexOf(this.currentSection);
      
      let nextIndex;
      if (e.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % sections.length;
      } else {
        nextIndex = (currentIndex - 1 + sections.length) % sections.length;
      }
      
      this.navigateToSection(sections[nextIndex]);
      this.updateActiveNav(sections[nextIndex]);
    }
  }

  handleScroll() {
    const header = document.querySelector('.header');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  handleResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && this.isMenuOpen) {
      this.toggleMobileMenu();
    }
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 20px',
      borderRadius: '8px',
      color: 'white',
      fontWeight: '500',
      zIndex: '10000',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease',
      backgroundColor: type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  // Utility functions
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.portfolioApp = new PortfolioApp();
});

// Make mudarSecao globally available for backward compatibility
window.mudarSecao = function(sectionId) {
  // Find the existing app instance or create a new one
  if (window.portfolioApp) {
    window.portfolioApp.navigateToSection(sectionId);
    window.portfolioApp.updateActiveNav(sectionId);
  } else {
    // If no instance exists, create one
    window.portfolioApp = new PortfolioApp();
    window.portfolioApp.navigateToSection(sectionId);
    window.portfolioApp.updateActiveNav(sectionId);
  }
};

