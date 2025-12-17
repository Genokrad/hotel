class DropdownList extends HTMLElement {
  constructor() {
    super();
    this.container = this
    this.items = this.querySelectorAll('.faq__button');
  }

  connectedCallback() {
    if (this.items.length > 0) {
      this.items.forEach(item => {
        item.addEventListener('click', () => {
          this.openConainer(item);
        })
      })
    }
  }

  openConainer(item) {
    const content = item.nextElementSibling;
    const icone = item.querySelector('.faq__item-button-icon');
    if (content.style.display === 'block') {
      content.style.display = 'none';
      icone.style.transform = 'rotate(0deg)';
    } else {
      content.style.display = 'block';
      icone.style.transform = 'rotate(180deg)';
    }
  }
}

customElements.define('dropdown-list', DropdownList);