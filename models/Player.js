// models/player.js
module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define('Player', {
    player_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING,
    team_id: DataTypes.INTEGER,
    position: DataTypes.STRING,
  }, {
    tableName: 'players',
    timestamps: false,
  });

  Player.associate = (models) => {
    Player.belongsTo(models.Team, { foreignKey: 'team_id' });
  };

  return Player;
};
