function addPresentacion(params = {}) {
  const template = document.querySelector("#presentacion__content-template");
  const container = document.querySelector(".presentacion__container");

  template.content.querySelector(".presentacion__texto").textContent =
    params.title;

  template.content.querySelector(".presentacion__parrafo").textContent =
    params.description;

  template.content.querySelector(".presentacio__img").src = params.image;

  const clone = document.importNode(template.content, true);
  container.appendChild(clone);
}

function getPresentacion() {
  return fetch(
    "https://cdn.contentful.com/spaces/lcp0qk4zorfk/environments/master/entries?access_token=ZnA3c6Rn8MqYu9NU8Q4ZGh5LFWj_x48PXlxe4EofzFw&content_type=presentacion"
  )
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      console.log(data);

      const assets = data.includes.Asset; // Acá están las imágenes

      const fieldsCollections = data.items.map((item) => {
        // Buscar la imagen correspondiente
        const imageId = item.fields.imagen?.sys?.id;
        const imageData = assets.find((a) => a.sys.id === imageId);
        const imageUrl = imageData ? "https:" + imageData.fields.file.url : "";

        return {
          title: item.fields.titulo,
          description: item.fields.descripcion,
          image: imageUrl,
        };
      });

      console.log(fieldsCollections); // Ver array final procesado

      return fieldsCollections;
    });
}

function addBienvenida(params = {}) {
  const template = document.querySelector("#bienvenida__content-template");
  const container = document.querySelector(".bienvenida__content");

  template.content.querySelector(".bienvenida__titulo").innerHTML = `
  <span class="hola">HOLA</span>
  <span class="soy">SOY</span>
  <span class="martin">MARTIN</span>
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
        (item) => item.fields.titulo === "HOLA SOY MARTIN"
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

const form = document.querySelector("#contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // evita que recargue la página

  const nombre = form.querySelector('input[placeholder="   Tu nombre"]').value;
  const email = form.querySelector('input[placeholder="   tu@mail.com"]').value;
  const mensaje = form.querySelector(".form-contacto__textarea").value;

  // armamos el mensaje que pide el ejercicio
  const body = {
    to: "martinvisuara10@gmal.com", // ← acá poné tu mail
    message: `
      Nombre: ${nombre}
      Email: ${email}
      Mensaje: ${mensaje}
    `,
  };

  fetch("https://apx.school/api/utils/email-to-student", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  })
    .then((res) => {
      console.log("Respuesta del servidor:", res);

      if (res.ok) {
        alert("Mensaje enviado con éxito");
      } else {
        alert("Error al enviar el mensaje");
      }
    })
    .catch((err) => {
      alert("Hubo un problema con el servidor");
      console.error(err);
    });
});

function main() {
  getPresentacion().then(function (productos) {
    for (const p of productos) {
      addPresentacion(p);
    }
  });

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
  botonComponent(document.querySelector(".boton-component"));
}

main();
