// routes/teamRoutes.js
const express = require('express');
const router = express.Router();
const { Team } = require('../models');

// POST /api/teams - create team
router.post('/', async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/teams - get all teams
router.get('/', async (req, res) => {
  const teams = await Team.findAll();
  res.json(teams);
});

module.exports = router;
