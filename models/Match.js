// models/match.js
module.exports = (sequelize, DataTypes) => {
  const Match = sequelize.define('Match', {
    match_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    home_team_id: DataTypes.INTEGER,
    away_team_id: DataTypes.INTEGER,
    scheduled_date: DataTypes.DATE,
    location: DataTypes.STRING,
    home_score: DataTypes.INTEGER,
    away_score: DataTypes.INTEGER,
    winner_id: DataTypes.INTEGER,
  }, {
    tableName: 'matches',
    timestamps: false,
  });

  Match.associate = (models) => {
    Match.belongsTo(models.Team, { foreignKey: 'home_team_id', as: 'HomeTeam' });
    Match.belongsTo(models.Team, { foreignKey: 'away_team_id', as: 'AwayTeam' });
    Match.belongsTo(models.Team, { foreignKey: 'winner_id', as: 'Winner' });
  };

  return Match;
};
