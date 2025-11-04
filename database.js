const { Sequelize } = require('sequelize');

const sequelize = new Sequelize("Rev", "postgres", "lazan", {
  host: "localhost",      // Replace with your Ubuntu server's local IP
  port: 5432,
  dialect: "postgres",
  dialectOptions: {
    // Remove SSL options if your local PostgreSQL doesn't use SSL
    // ssl: {
    //   rejectUnauthorized: false,
    // },
  },
});

module.exports = sequelize;