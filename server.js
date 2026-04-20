const express = require('express');
const path = require('path'); // Añadido para manejar rutas de archivos
const app = express();

app.use(express.json());

// Ajuste para que Render siempre encuentre la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

let productos = [
  { id: 1, nombre: "Paracetamol", precio: 30, categoria: "Analgésico", img: "https://via.placeholder.com/150" },
  { id: 2, nombre: "Ibuprofeno", precio: 45, categoria: "Analgésico", img: "https://via.placeholder.com/150" },
  { id: 3, nombre: "Jarabe para la tos", precio: 80, categoria: "Jarabes", img: "https://via.placeholder.com/150" },
  { id: 4, nombre: "Vitamina C", precio: 60, categoria: "Vitaminas", img: "https://via.placeholder.com/150" }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.post('/api/productos', (req, res) => {
  const nuevo = req.body;
  nuevo.id = productos.length + 1;
  productos.push(nuevo);
  res.json(nuevo);
});

app.delete('/api/productos/:id', (req, res) => {
  productos = productos.filter(p => p.id != req.params.id);
  res.send("Producto eliminado");
});

// Esta ruta ayuda a que si refrescas la página, no te salga error 404
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor ejecutándose en el puerto " + PORT);
});