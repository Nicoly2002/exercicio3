const express = require("express");
const app = express();

app.get("/exercicio/:nome/:idade", (req, res) => {
  const {nome, idade} = req.params;
  res.status(200).json({
    mensagem: `Seu nome é ${nome}, idade:${idade} está velho`
  });
});

app.listen(3011, () => {
  console.log("Nicoly, Servidor está ligado");
});
