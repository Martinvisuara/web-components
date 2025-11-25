function cardComponent(el, url) {
  const componentEl = document.createElement("div");

  componentEl.innerHTML = `
<template id="misServicios-content-template">
      <div class="misServicios-content">
        <div class="misServicios__card-imgs">
          <div class="misService__card-conteiner-unaImg">
            <img src="" alt="" class="misServicios__card-img img-1" />
          </div>
          <div class="misService__card-conteiner-unaImg">
            <img src="" alt="" class="misServicios__card-img img-2" />
          </div>
          <div class="misService__card-conteiner-unaImg">
            <img src="" alt="" class="misServicios__card-img img-3" />
          </div>
        </div>
        <div class="misServicios__card-content-text">
          <h4 class="misServicios__card-titulo"></h4>
          <p class="misServicios-card-parrafo"></p>
        </div>
      </div>
    </template>
`;

  function addServicios(params = {}) {
    const template = componentEl.querySelector(
      "#misServicios-content-template"
    );
    const container = document.querySelector(".misServicios__cards-container");

    const img1 = template.content.querySelector(".img-1");
    const img2 = template.content.querySelector(".img-2");
    const img3 = template.content.querySelector(".img-3");

    // Solo si existe la etiqueta, le asigno src
    if (img1) img1.src = params.images[0] || "";
    if (img2) img2.src = params.images[1] || "";
    if (img3) img3.src = params.images[2] || "";

    template.content.querySelector(".misServicios__card-titulo").textContent =
      params.title;
    template.content.querySelector(".misServicios-card-parrafo").textContent =
      params.description;

    // Eliminar imagenes vacias
    const imgs = template.content.querySelectorAll(".misServicios__card-img");
    imgs.forEach((img) => {
      if (!img.src || img.src.trim() === "") {
        img.remove();
      }
    });

    const clone = document.importNode(template.content, true);
    container.appendChild(clone);
  }

  function getProductos() {
    return fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        const assets = data.includes.Asset; // Acá están las imágenes

        const fieldsCollections = data.items.map((item) => {
          let imageIds = [];
          const imagenField = item.fields.imagen;

          if (Array.isArray(imagenField)) {
            imageIds = imagenField.map((img) => img.sys.id);
          } else if (imagenField?.sys?.id) {
            imageIds = [imagenField.sys.id];
          }

          // Buscar en assets cada imagen
          const images = imageIds.map((id) => {
            const imgData = assets.find((a) => a.sys.id === id);
            return imgData ? "https:" + imgData.fields.file.url : "";
          });

          return {
            title: item.fields.titulo,
            description: item.fields.descripcion,
            images: images, // array con 3 URLs
          };
        });

        return fieldsCollections;
      });
  }

  getProductos().then(function (productos) {
    for (const p of productos) {
      addServicios(p);
    }
  });

  el.appendChild(componentEl);
}
