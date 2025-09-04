'use strict';

const { SPARE_PARTS_TABLE, SparePartsSchema } = require('./../models/spareParts.model');
const { SPARE_PARTS_DETAIL_TABLE, SparePartsDetailSchema } = require('./../models/sparePartsDetail.model');



/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface) {
    await queryInterface.createTable(SPARE_PARTS_TABLE, SparePartsSchema);
    await queryInterface.createTable(SPARE_PARTS_DETAIL_TABLE, SparePartsDetailSchema);
  },

  async down (queryInterface) {
    await queryInterface.dropTable(SPARE_PARTS_TABLE);
    await queryInterface.dropTable(SPARE_PARTS_DETAIL_TABLE);
  }
};
