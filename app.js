// Importeer de Express-bibliotheek
const express = require('express');
const app = express(); // Maak een nieuwe Express-applicatie
const port = 3000; // Definieer het poortnummer waarop de server luistert

// Stel EJS in als de template-engine
// Dit vertelt Express om EJS te gebruiken voor het renderen van views
app.set('view engine', 'ejs');

// Definieer een route voor de root-URL ('/')
// Wanneer een gebruiker '/' bezoekt, rendert de server de 'index.ejs'-template
app.get('/', (req, res) => {
    // Geef een dynamisch bericht door aan de template
    res.render('index', { message: 'Dit is een dynamisch bericht dat aan de template wordt doorgegeven!' });
});

// Start de server en luister op de gedefinieerde poort
// Dit maakt de applicatie toegankelijk op http://localhost:3000
app.listen(port, () => {
    console.log(`Server draait op http://localhost:${port}`);
});