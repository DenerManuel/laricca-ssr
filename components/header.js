class WebHeader extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <header>
      <nav class="navigation-menu">
        <ul>
          <li>
            <a href="home-screen.html">
              <img src="../img/header/home.png" alt="Home" />
            </a>
            Home
          </li>
          <li>
            <a href="dishes-page.html">
              <img src="../img/header/dishes.png" alt="Pratos" />
            </a>
            Pratos
          </li>
          <li>
            <a href="drinks-page.html">
              <img src="../img/header/drinks.png" alt="Bebidas" />
            </a>
            Bebidas
          </li>
          <li>
            <a href="snacks-page.html">
              <img src="../img/header/snacks.png" alt="Petiscos" />
            </a>
            Petiscos
          </li>
          <li>
            <a href="desserts-page.html">
              <img src="../img/header/desserts.png" alt="Sobremesas" />
            </a>
            Sobremesas
          </li>
          <li>
            <a href="shopping-cart-page.html">
              <img src="../img/header/shopping-cart.png" alt="Carrinho de Compras" />
            </a>
            Carrinho
          </li>
        </ul>
      </nav>
    </header>
    `;

    this.setActiveLink();
  }

  setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === '') {
      currentPage = 'index.html';
    }

    const links = this.querySelectorAll('a');

    links.forEach((link) => {
      const linkPage = link.getAttribute('href');

      if (linkPage === currentPage) {
        link.classList.add('active-page');
      }
    });
  }
}

customElements.define('web-header', WebHeader);
