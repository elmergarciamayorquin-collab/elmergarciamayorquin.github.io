// ===== Configuración =====
const TIENDA = "cachondos-Caps";
const WHATSAPP = "526951102022"; // +52 695 110 2022 (solo números, con código de país)

// El catálogo y las tallas ahora vienen de MySQL (api/gorras.php)

// ===== Utilidades =====
const grid = document.getElementById("grid");
const toast = document.getElementById("toast");
let toastTimer;

function avisar(texto) {
  toast.textContent = texto;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}

function escapar(t) {
  const d = document.createElement("div");
  d.textContent = t ?? "";
  return d.innerHTML;
}

function enlaceWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

function mensajePedido(gorra, talla) {
  return (
    `Hola ${TIENDA} 👋\n` +
    `Quiero pedir esta gorra:\n\n` +
    `• Modelo: ${gorra.nombre}\n` +
    `• Talla: ${talla}\n\n` +
    `¿La tienen disponible?`
  );
}

// Guarda el pedido en la base de datos (no bloquea la apertura de WhatsApp)
function guardarPedido(gorraId, talla) {
  fetch("api/pedido.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ gorra_id: gorraId, talla }),
    keepalive: true
  }).catch(() => {});
}

// ===== Dibujar el catálogo =====
function crearTarjeta(gorra, tallas) {
  const art = document.createElement("article");
  art.className = "gorra";
  art.dataset.color = gorra.color;

  const opciones = tallas.map(t => `<option value="${escapar(t)}">${escapar(t)}</option>`).join("");
  const precio = gorra.precio ? `<p class="precio">${escapar(gorra.precio)}</p>` : "";

  art.innerHTML = `
    <div class="gorra-foto">
      <img src="${escapar(gorra.foto)}" alt="Gorra ${escapar(gorra.nombre)}" loading="lazy">
    </div>
    <h3>${escapar(gorra.nombre)}</h3>
    <p class="desc">${escapar(gorra.descripcion)}</p>
    ${precio}
    <div class="gorra-pedido">
      <select aria-label="Talla de ${escapar(gorra.nombre)}">${opciones}</select>
      <button type="button" class="btn">Pedir por WhatsApp</button>
    </div>
  `;

  const select = art.querySelector("select");
  art.querySelector("button").addEventListener("click", () => {
    const url = enlaceWhatsApp(mensajePedido(gorra, select.value));
    guardarPedido(gorra.id, select.value);
    avisar(`Abriendo WhatsApp: ${gorra.nombre}, talla ${select.value}`);
    window.open(url, "_blank", "noopener");
  });

  return art;
}

async function cargarCatalogo() {
  try {
    const res = await fetch("api/gorras.php");
    if (!res.ok) throw new Error();
    const { gorras, tallas } = await res.json();
    grid.innerHTML = "";
    gorras.forEach(g => grid.appendChild(crearTarjeta(g, tallas)));
  } catch {
    grid.innerHTML = "<p>No se pudo cargar el catálogo. Revisa que Apache y MySQL estén encendidos en XAMPP.</p>";
  }
}

cargarCatalogo();

// ===== Filtros por color =====
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelector(".chip.activo").classList.remove("activo");
    chip.classList.add("activo");

    const filtro = chip.dataset.filtro;
    grid.querySelectorAll(".gorra").forEach(tarjeta => {
      tarjeta.hidden = filtro !== "todas" && tarjeta.dataset.color !== filtro;
    });
  });
});

// ===== Enlace de contacto del pie =====
document.getElementById("contacto-link").href =
  enlaceWhatsApp(`Hola ${TIENDA} 👋 Quisiera más información.`);
