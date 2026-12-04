
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint para mostrar el nombre y el álbum favorito
app.get('/api/favorito', (req, res) => {
    res.status(200).json({
        nombre: "Andhre González",
        album: "Primer Día de Clases"
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`API REST: http://localhost:${PORT}/api/favorito`);
});
