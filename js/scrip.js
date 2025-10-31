// Crear tarjeta
document.getElementById("crearTarjeta").addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value;
  const edad = document.getElementById("edad").value;
  const descripcion = document.getElementById("descripcion").value;

  if (nombre && edad && descripcion) {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
      <h3>${nombre}</h3>
      <p>Edad: ${edad}</p>
      <p>${descripcion}</p>
      <button onclick="eliminarTarjeta(this)">Eliminar</button>
      <button onclick="modificarTarjeta(this)">Modificar</button>
    `;
    document.getElementById("tarjetasList").appendChild(tarjeta);
  } else {
    alert("Por favor, completa todos los campos.");
  }
});

// Eliminar tarjeta
function eliminarTarjeta(btn) {
  const tarjeta = btn.parentElement;
  tarjeta.remove();
}

// Modificar tarjeta
function modificarTarjeta(btn) {
  const tarjeta = btn.parentElement;
  const nombre = prompt("Nuevo nombre:", tarjeta.querySelector("h3").innerText);
  const edad = prompt("Nueva edad:", tarjeta.querySelector("p").innerText.split(": ")[1]);
  const descripcion = prompt("Nueva descripción:", tarjeta.querySelectorAll("p")[1].innerText);
  
  if (nombre && edad && descripcion) {
    tarjeta.querySelector("h3").innerText = nombre;
    tarjeta.querySelector("p").innerText = `Edad: ${edad}`;
    tarjeta.querySelectorAll("p")[1].innerText = descripcion;
  }
}
