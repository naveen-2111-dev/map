import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite', 
  logging: false,
  pool:{
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});
