function headerComponent(el) {
  const componentEl = document.createElement("div");

  componentEl.innerHTML = `
    <div class="header-container">
        <img src="assets/letter-m.png" alt="" class="logo" />
        <button class="header__buton">
          <img
            src="assets/table-of-contents.png"
            alt=""
            class="header__butoon-img"
          />
        </button>
        <div class="header__modal">
          <button class="header__modal-cierra-ventana">
            <img src="assets/x.png" alt="" class="header__butoon-img-modal" />
          </button>
          <div class="header__modal-content">
            <button id="btn-portfolio-modal" class="header__button-modal">
              Portfolio
            </button>
            <button id="btn-servicios-modal" class="header__button-modal">
              Servicios
            </button>
            <button id="btn-contactos-modal" class="header__button-modal">
              Contactos
            </button>
          </div>
        </div>
        <div class="header__content-button">
          <button id="btn-portfolio" class="header__button-desktop">
            Portfolio
          </button>
          <button id="btn-servicios" class="header__button-desktop">
            Servicios
          </button>
          <button id="btn-contactos" class="header__button-desktop">
            Contactos
          </button>
        </div>
      </div>
      `;

  const btnPortfolio = componentEl.querySelector("#btn-portfolio");
  const btnServicios = componentEl.querySelector("#btn-servicios");
  const btnContactos = componentEl.querySelector("#btn-contactos");

  btnPortfolio.addEventListener("click", () => {
    window.location.href = "/web-y-componentes/portfolio.html";
  });

  btnServicios.addEventListener("click", () => {
    window.location.href = "/web-y-componentes/servicios.html";
  });

  btnContactos.addEventListener("click", () => {
    window.location.href = "/web-y-componentes/contacto.html";
  });

  (function () {
    const botonAbreVentanaEl = componentEl.querySelector(".header__buton");
    const botonCerrarVentana = componentEl.querySelector(
      ".header__modal-cierra-ventana"
    );
    const ventanaEl = componentEl.querySelector(".header__modal");

    botonAbreVentanaEl.addEventListener("click", () => {
      ventanaEl.style.display = "inherit";
    });
    botonCerrarVentana.addEventListener("click", () => {
      ventanaEl.style.display = "";
    });
  })();

  const btnPortfolioModal = componentEl.querySelector("#btn-portfolio-modal");
  const btnServiciosModal = componentEl.querySelector("#btn-servicios-modal");
  const btnContactosModal = componentEl.querySelector("#btn-contactos-modal");

  btnPortfolioModal.addEventListener("click", () => {
    window.location.href = "/web-y-componentes/portfolio.html";
  });

  btnServiciosModal.addEventListener("click", () => {
    window.location.href = "/web-y-componentes/servicios.html";
  });

  btnContactosModal.addEventListener("click", () => {
    window.location.href = "/web-y-componentes/contacto.html";
  });

  el.appendChild(componentEl);
}
