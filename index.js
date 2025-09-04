const express = require('express');

const routerApi = require('./router/index')

const app = express();

const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hola');
});

routerApi(app);

app.listen(port, () => {
  console.log('Server Working');
});
