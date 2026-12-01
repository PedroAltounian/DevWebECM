const express = require('express');

const app = express();

// Lê o corpo das requisições com Content-Type: application/json e o coloca em req.body
app.use(express.json());

// 1. Headers CORS — sem rota: vale para todas as requisições
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});

// 2. POST /api/stuff — recebe um novo objeto (ainda sem banco de dados, só mostra no console)
app.post('/api/stuff', (req, res) => {
  console.log(req.body);
  res.status(201).json({ message: 'Objet créé !' });
});

// 3. GET /api/stuff — devolve dois objetos de teste
app.get('/api/stuff', (req, res) => {
  const stuff = [
    {
      _id: 'oeihfzeoi',
      title: 'Mon premier objet',
      description: 'Les infos de mon premier objet',
      imageUrl: 'https://cdn.pixabay.com/photo/2019/06/11/18/56/camera-4267692_1280.jpg',
      price: 4900,
      userId: 'qsomihvqios',
    },
    {
      _id: 'oeihfzeomoihi',
      title: 'Mon deuxième objet',
      description: 'Les infos de mon deuxième objet',
      imageUrl: 'https://cdn.pixabay.com/photo/2019/06/11/18/56/camera-4267692_1280.jpg',
      price: 2900,
      userId: 'qsomihvqios',
    },
  ];
  res.status(200).json(stuff);
});

module.exports = app;
