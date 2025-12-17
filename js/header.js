class Hamburger extends HTMLElement {
  constructor() {
    super();
    this.container = this
    this.hamburger = this.querySelector('.header__hamburger');
    this.dropdown = this.querySelector('.header__dropdown')
    this.body = document.querySelector('body')
    this.links = this.querySelectorAll('.menu-link')
    this.primaryButtons = this.container.querySelectorAll('.button-primary')
    this.secondaryButtons = this.container.querySelectorAll('.button-secondary')
    this.screenWidthValue = this.screenWidth()
    this.scrollY = 0
  }

  connectedCallback() {
    if (this.primaryButtons.length > 0) {
      this.primaryButtons.forEach(button => {
        button.addEventListener('click', (event) => {
          event.stopPropagation();
          this.closeDropdown();
        })
      })
    }

    if (this.secondaryButtons.length > 0) {
      this.secondaryButtons.forEach(button => {
        button.addEventListener('click', (event) => {
          event.stopPropagation();
          this.closeDropdown();
        })
      })
    }

    if (this.links.length > 0) {
      this.links.forEach(link => {
        link.addEventListener('click', (event) => {
          event.stopPropagation();
          this.closeDropdown();
        })
      })
    }
    if (this.container) {
      this.container.addEventListener('click', (event) => {
        event.stopPropagation();
      })
    }

    if (this.hamburger) {
      this.hamburger.addEventListener('click', () => {
        this.screenWidthValue = this.screenWidth()
        this.hamburger.classList.toggle('header__hamburger-open');
        this.dropdown.classList.toggle('header__dropdown--open');
        this.body.classList.toggle('no-scroll');
      });
    }

    if (this.body) {
      this.body.addEventListener('click', () => {
        this.closeDropdown();
      });
    }

    this.changeColorBackgroundByScroll()
  }

  closeDropdown() {
    this.hamburger.classList.remove('header__hamburger-open');
    this.dropdown.classList.remove('header__dropdown--open');
    this.body.classList.remove('no-scroll');
  }

  changeColorBackgroundByScroll() {
    const header = this.container.closest('header');
    let lastScrollY = window.scrollY;
    let isHeaderVisible = true;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY;

      if (currentScrollY > 25) {
        if (this.screenWidthValue) {
          header.style.backgroundColor = 'var(--color-secondary-bg-color)';
        }
      } else {
        if (this.screenWidthValue) {
          header.style.backgroundColor = 'transparent';
        }
      }

      if (scrollDifference > 20 && isHeaderVisible) {
        header.style.transform = 'translateY(-100%)';
        header.style.transition = 'transform 0.3s ease-in-out';
        isHeaderVisible = false;
      } else if (scrollDifference < -20 && !isHeaderVisible) {
        header.style.transform = 'translateY(0)';
        header.style.transition = 'transform 0.3s ease-in-out';
        isHeaderVisible = true;
      }

      lastScrollY = currentScrollY;
    });
  }

  screenWidth() {
    if (window.innerWidth > 1023) {
      return true
    } else {
      return false
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  customElements.define('header-element', Hamburger);
});