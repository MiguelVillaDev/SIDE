'use strict';
const { USER_TABLE, UserSchema } = require('./../models/users.model');
const { HOUROMETER_TABLE, HourometerSchema} = require('./../models/hourometer.model')
const { FINDING_TABLE, FindingSchema} = require('./../models/finding.model');
const { CONDITION_TABLE, ConditionSchema} = require('../models/condition.model');
const { MOTORIZED_TABLE, MotorizedSchema } = require('../models/motorized.model');
const { NONMOTORIZED_TABLE, NonMotorizedSchema } = require('../models/nonMotorized.model');
const { TICKET_REPORT_TABLE, TicketReportSchema} = require('../models/ticket.report.model');
const { RESOLUTION_TABLE, ResolutionSchema } = require ('../models/resolution.model');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface) {
    await queryInterface.createTable(HOUROMETER_TABLE, HourometerSchema);
    await queryInterface.createTable(USER_TABLE, UserSchema);
    await queryInterface.createTable(FINDING_TABLE, FindingSchema);
    await queryInterface.createTable(CONDITION_TABLE, ConditionSchema);
    await queryInterface.createTable(MOTORIZED_TABLE, MotorizedSchema);
    await queryInterface.createTable(NONMOTORIZED_TABLE, NonMotorizedSchema);
    await queryInterface.createTable(TICKET_REPORT_TABLE, TicketReportSchema);
    await queryInterface.createTable(RESOLUTION_TABLE, ResolutionSchema);
  },

  async down (queryInterface) {
    await queryInterface.dropAllTables();
  }
};
