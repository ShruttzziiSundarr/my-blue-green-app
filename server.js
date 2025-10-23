const express = require('express');
const app = express();
const PORT = 3000;

// Read version and color from environment variables
const APP_VERSION = process.env.APP_VERSION || "1.0.0 (Blue)";
const BG_COLOR = process.env.BG_COLOR || "lightblue";

app.get('/', (req, res) => {
  // Send back simple HTML
  res.send(`
    <body style="background-color:${BG_COLOR}; font-family: sans-serif; text-align: center; padding-top: 100px;">
      <h1>Hello! This is version ${APP_VERSION}</h1>
    </body>
  `);
});

app.listen(PORT, () => {
  console.log(`App (Version: ${APP_VERSION}) listening on port ${PORT}`);
});
