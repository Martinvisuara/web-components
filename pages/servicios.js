function addBienvenida(params = {}) {
  const template = document.querySelector("#bienvenida__content-template");
  const container = document.querySelector(".bienvenida__content");

  template.content.querySelector(".bienvenida__titulo").innerHTML = `
  <span class="hola">Mis</span>
  <span class="soy"></span>
  <span class="martin">Servicios</span>
`;

  template.content.querySelector(".bienvenida__img").src = params.image;

  const clone = document.importNode(template.content, true);
  container.appendChild(clone);
}

function getBienvenida() {
  return fetch(
    "https://cdn.contentful.com/spaces/lcp0qk4zorfk/environments/master/entries?access_token=ZnA3c6Rn8MqYu9NU8Q4ZGh5LFWj_x48PXlxe4EofzFw&content_type=bienvenida"
  )
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      console.log(data);

      const assets = data.includes.Asset; // Acá están las imágenes

      // 🔥 Filtrar SOLO el item con titulo "HOLA SOY MARTIN"
      const soloMartin = data.items.filter(
        (item) => item.fields.titulo === "Mis trabajos"
      );

      const fieldsCollections = soloMartin.map((item) => {
        // Buscar la imagen correspondiente
        const imageId = item.fields.imagen?.sys?.id;
        const imageData = assets.find((a) => a.sys.id === imageId);
        const imageUrl = imageData ? "https:" + imageData.fields.file.url : "";

        return {
          title: item.fields.titulo,
          image: imageUrl,
        };
      });

      console.log(fieldsCollections); // Ver array final procesado

      return fieldsCollections;
    });
}

function main() {
  getBienvenida().then(function (productos) {
    for (const p of productos) {
      addBienvenida(p);
    }
  });

  headerComponent(document.querySelector(".header-component"));
  footerComponent(document.querySelector(".footer-component"));
  cardComponent(
    document.querySelector(".misServicios-component"),
    "https://cdn.contentful.com/spaces/lcp0qk4zorfk/environments/master/entries?access_token=ZnA3c6Rn8MqYu9NU8Q4ZGh5LFWj_x48PXlxe4EofzFw&content_type=servicios"
  );
}

main();
