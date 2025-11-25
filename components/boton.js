function botonComponent(el) {
  const componentEl = document.createElement("div");

  componentEl.innerHTML = `
    <button class="button">
        Enviar
        <img src="assets/send.png" alt="" />
    </button>
    `;

  el.appendChild(componentEl);
}
