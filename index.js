
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint para mostrar el nombre y la canción favorita
app.get('/api/favorito', (req, res) => {
    res.status(200).json({
        nombre: "Andhre González",
        cancion: "512 - Mora y Jhayco"
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`API REST: http://localhost:${PORT}/api/favorito`);
});
