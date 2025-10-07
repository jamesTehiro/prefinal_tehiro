// models/team.js
module.exports = (sequelize, DataTypes) => {
  const Team = sequelize.define('Team', {
    team_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING,
  }, {
    tableName: 'teams',
    timestamps: false,
  });

  Team.associate = (models) => {
    Team.hasMany(models.Player, { foreignKey: 'team_id' });
    Team.hasMany(models.Match, { foreignKey: 'home_team_id', as: 'HomeMatches' });
    Team.hasMany(models.Match, { foreignKey: 'away_team_id', as: 'AwayMatches' });
    Team.hasMany(models.Match, { foreignKey: 'winner_id', as: 'Wins' });
  };

  return Team;
};
