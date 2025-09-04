const { User , UserSchema} = require('./users.model');
const { Hourometer, HourometerSchema } = require('./hourometer.model');
const { Finding, FindingSchema } = require('./finding.model');
const { Condition, ConditionSchema } = require('./condition.model');
const { Motorized, MotorizedSchema } = require('./motorized.model');
const { NonMotorized, NonMotorizedSchema } = require('./nonMotorized.model');
const { TicketReport, TicketReportSchema } = require('./ticket.report.model');
const { Resolution, ResolutionSchema } = require('./resolution.model');
const { SpareParts, SparePartsSchema} = require('./spareParts.model');
const { MotorizedHourometer, MotorizedHourometerSchema } = require('./motorizedHourometer');
const { SparePartsDetail, SparePartsDetailSchema } = require('./sparePartsDetail.model');


function setupModels(sequelize){
    User.init(UserSchema, User.config(sequelize));
    Hourometer.init(HourometerSchema, Hourometer.config(sequelize));
    Finding.init(FindingSchema, Finding.config(sequelize));
    Condition.init(ConditionSchema, Condition.config(sequelize));
    Motorized.init(MotorizedSchema, Motorized.config(sequelize));
    NonMotorized.init(NonMotorizedSchema, NonMotorized.config(sequelize));
    TicketReport.init(TicketReportSchema, TicketReport.config(sequelize));
    Resolution.init(ResolutionSchema, Resolution.config(sequelize));
    SpareParts.init(SparePartsSchema, SpareParts.config(sequelize));
    MotorizedHourometer.init(MotorizedHourometerSchema, MotorizedHourometer.config(sequelize));
    SparePartsDetail.init(SparePartsDetailSchema,SparePartsDetail.config(sequelize));


    User.associate(sequelize.models);
    Finding.associate(sequelize.models);
    Condition.associate(sequelize.models);
    Motorized.associate(sequelize.models);
    NonMotorized.associate(sequelize.models);
    TicketReport.associate(sequelize.models);
    Resolution.associate(sequelize.models);

};

module.exports = setupModels;