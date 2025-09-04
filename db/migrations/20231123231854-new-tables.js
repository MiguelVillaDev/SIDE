'use strict';
const { MOTORIZED_HOUROMETER_TABLE, MotorizedHourometerSchema } = require('./../models/motorizedHourometer');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface) {
    await queryInterface.createTable(MOTORIZED_HOUROMETER_TABLE, MotorizedHourometerSchema);

  },

  async down (queryInterface) {
    await queryInterface.dropTable(MOTORIZED_HOUROMETER_TABLE);
  }
};
