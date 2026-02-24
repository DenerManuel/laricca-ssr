class WebTitle extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <title>Laricca - Página Inicial</title>
    `;
  }
}

customElements.define('web-title', WebTitle);
