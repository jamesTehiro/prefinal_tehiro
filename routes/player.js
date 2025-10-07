
const express = require('express');
const router = express.Router();
const { Player, Team } = require('../models');

// POST /api/player-team
// Add a player to a team
router.post('/player-team', async (req, res) => {
  try {
    const { name, teamId, ...otherFields } = req.body;

    if (!name || !teamId) {
      return res.status(400).json({ error: 'Name and teamId are required' });
    }

    const team = await Team.findByPk(teamId);
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }

    const player = await Player.create({ name, teamId, ...otherFields });
    res.status(201).json(player);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/player-team?teamId=
// List all players in a team
router.get('/player-team', async (req, res) => {
  try {
    const { teamId } = req.query;
    if (!teamId) {
      return res.status(400).json({ error: 'teamId query parameter is required' });
    }

    const players = await Player.findAll({ where: { teamId } });
    res.json(players);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Keep your existing routes:

// GET /api/players/:id
router.get('/:id', async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    if (player) {
      res.json(player);
    } else {
      res.status(404).json({ error: 'Player not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
