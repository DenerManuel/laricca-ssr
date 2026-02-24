class WebFooter extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <footer>
        <p class="copyright">
          Copyright &copy; 2026 Laricca - Todos os direitos reservados
        </p>
      </footer>
    `;
  }
}

customElements.define('web-footer', WebFooter);
