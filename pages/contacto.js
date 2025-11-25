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
  headerComponent(document.querySelector(".header-component"));
  footerComponent(document.querySelector(".footer-component"));
  botonComponent(document.querySelector(".boton-component"));
}

main();
