const express = require("express");
const app = express();
const port = 3002;
const db = require("./models"); 


const teamRoutes = require('./routes/team');
const playerRoutes = require('./routes/player');
const matchRoutes = require('./routes/match');


app.use(express.json());


app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/matches', matchRoutes);


app.get("/", (req, res) => {
  res.send("prefinal_tehiro Backend is running");
});


db.sequelize.sync()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Server running at http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error("Failed to sync database:", err);
  });
