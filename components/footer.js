function footerComponent(el) {
  const componentEl = document.createElement("div");

  componentEl.innerHTML = `
      <div class="footer__content">
        <div class="footer__content-logo">
          <img src="assets/letter-m.png" alt="" class="logo" />
        </div>
        <div class="footer__contactos">
          <div id="btn-home" class="footer__icono-texto">
            <img src="assets/house.png" alt="" />
            <span>Home</span>
          </div>
          <div id="btn-servicios" class="footer__icono-texto">
            <img src="assets/user.png" alt="" />
            <span>Servicios</span>
          </div>
          <div id="btn-contacto" class="footer__icono-texto">
            <img src="assets/phone.png" alt="" />
            <span>Contacto</span>
          </div>
        </div>
        <div class="footer__redes-sociales">
          <button class="footer__redes">
            <img
              src="assets/linkedin.png"
              alt=""
              class="footer__redes-iconos"
            />
          </button>
          <button class="footer__redes">
            <img src="assets/github.png" alt="" class="footer__redes-iconos" />
          </button>
          <button class="footer__redes">
            <img src="assets/twitter.png" alt="" class="footer__redes-iconos" />
          </button>
        </div>
        <a class="footer__enlace" href="https://apx.school/"
          >https//apx.school</a
        >
      </div>
`;

  const btnHome = componentEl.querySelector("#btn-home");
  const btnServicios = componentEl.querySelector("#btn-servicios");
  const btnContactos = componentEl.querySelector("#btn-contacto");

  btnServicios.addEventListener("click", () => {
    window.location.href = "../servicios.html";
  });

  btnContactos.addEventListener("click", () => {
    window.location.href = "../contacto.html";
  });

  el.appendChild(componentEl);
}
