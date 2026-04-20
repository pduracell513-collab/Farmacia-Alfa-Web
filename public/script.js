let lista = [];

async function cargar() {
  const res = await fetch('/api/productos');
  lista = await res.json();
  mostrar(lista);
}

function mostrar(data) {
  const cont = document.getElementById('productos');
  cont.innerHTML = "";

  data.forEach(p => {
    cont.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>
        <small>${p.categoria}</small><br>
        <button onclick="eliminar(${p.id})">Eliminar</button>
      </div>
    `;
  });
}

async function agregar() {
  const nombre = document.getElementById('nombre').value;
  const precio = document.getElementById('precio').value;
  const categoria = document.getElementById('categoriaInput').value;
  const img = document.getElementById('img').value || "https://via.placeholder.com/150";

  await fetch('/api/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, precio, categoria, img })
  });

  document.getElementById('nombre').value = "";
  document.getElementById('precio').value = "";
  document.getElementById('categoriaInput').value = "";
  document.getElementById('img').value = "";

  cargar();
}


async function eliminar(id) {
  await fetch('/api/productos/' + id, {
    method: 'DELETE'
  });

  cargar();
}

function filtrar() {
  const texto = document.getElementById('buscador').value.toLowerCase();
  const filtrados = lista.filter(p => p.nombre.toLowerCase().includes(texto));
  mostrar(filtrados);
}

// Filtrar por categoría
function filtrarCategoria() {
  const cat = document.getElementById('categoria').value;

  if (cat === "") {
    mostrar(lista);
  } else {
    const filtrados = lista.filter(p => p.categoria === cat);
    mostrar(filtrados);
  }
}

cargar();