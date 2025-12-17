class ButtonIban extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.addEventListener("click", () => {
      navigator.clipboard.writeText(this.dataset.iban);
      this.classList.add("bank__iban-copy--active");

      setTimeout(() => {
        this.classList.remove("bank__iban-copy--active");
      }, 2000);
    });
  }
}

customElements.define("button-iban", ButtonIban);