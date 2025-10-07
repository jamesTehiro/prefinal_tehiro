
const express = require('express');
const router = express.Router();
const { Match } = require('../models');
const { Op } = require('sequelize'); // Import Op for operators

// POST /api/matches
// Schedule a new match
router.post('/', async (req, res) => {
  try {
    const { team1Id, team2Id, scheduledDate, location } = req.body;

    if (!team1Id || !team2Id || !scheduledDate) {
      return res.status(400).json({ error: 'team1Id, team2Id, and scheduledDate are required' });
    }

    const newMatch = await Match.create({
      team1Id,
      team2Id,
      scheduledDate,
      location,
      status: 'scheduled',  // Initial status
      scoreTeam1: null,
      scoreTeam2: null
    });

    res.status(201).json(newMatch);
  } catch (error) {
    console.error('Error scheduling match:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/matches
// Get all upcoming matches (status = 'scheduled' and scheduledDate >= today)
router.get('/', async (req, res) => {
  try {
    const today = new Date();

    const upcomingMatches = await Match.findAll({
      where: {
        status: 'scheduled',
        scheduledDate: {
          [Op.gte]: today
        }
      }
    });

    res.json(upcomingMatches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/matches/:id
// Update scores or result of a match
router.put('/:id', async (req, res) => {
  try {
    const { scoreTeam1, scoreTeam2, status } = req.body;

    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    if (scoreTeam1 !== undefined) match.scoreTeam1 = scoreTeam1;
    if (scoreTeam2 !== undefined) match.scoreTeam2 = scoreTeam2;
    if (status !== undefined) match.status = status;

    await match.save();

    res.json(match);
  } catch (error) {
    console.error('Error updating match:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
