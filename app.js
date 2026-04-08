const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const nomApp = process.env.NOM_APP || "Mon API Node.js sur Render";

app.get("/", (req, res) => {
  res.send(`Bienvenue sur ${nomApp}`);
});

app.get("/about", (req, res) => {
  res.send("Ceci est une petite API Express déployée sur Render.");
});

app.get("/bonjour", (req, res) => {
  res.send("Bonjour RAIS SOLAIMAN , ton API fonctionne correctement !");
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});