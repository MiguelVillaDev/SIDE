const { Model, DataTypes, Sequelize} = require('sequelize');
const { USER_TABLE } = require('./users.model');
const { FINDING_TABLE } = require('./finding.model');
const { NONMOTORIZED_TABLE } = require('./nonMotorized.model');
const { MOTORIZED_TABLE } = require('./motorized.model');


const TICKET_REPORT_TABLE = 'ticket_report';

const TicketReportSchema = {
    id:{
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        type:DataTypes.INTEGER

    },
    description:{
        allowNull:false,
        type:DataTypes.TEXT
    },
    createdAt:{
        allowNull:false,
        type:DataTypes.DATE,
        field:'created_at',
        defaultValue: Sequelize.NOW
    },
    resolved:{
        allowNull:false,
        type:DataTypes.BOOLEAN
    },
    userId:{
        field:'user_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
            model:USER_TABLE,
            pk:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'CASCADE'
    },
    findingId:{
        field:'finding_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
            model:FINDING_TABLE,
            pk:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'SET NULL'
    },
    nonMotorizedId:{
        field:'non_motorized_id',
        allowNull:true,
        type:DataTypes.INTEGER,
        references:{
            model: NONMOTORIZED_TABLE,
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'SET NULL'
    },
    motorizedId:{
        field:'motorized_id',
        allowNull:true,
        type:DataTypes.INTEGER,
        references:{
            model: MOTORIZED_TABLE,
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'SET NULL'
    },
};

class TicketReport extends Model {

    static associate (models) {
        this.belongsTo(models.User, {as: 'user'});
        this.belongsTo(models.Finding, {as:'finding'});
        this.belongsTo(models.NonMotorized, {as:'non_motorized'});
        this.belongsTo(models.Motorized, {as:'motorized'});
    };

    static config (sequelize){
        return{
            sequelize,
            tableName:TICKET_REPORT_TABLE,
            modelName:'TicketReport',
            timestamps:false
        }
    }
};

module.exports = { TicketReport, TicketReportSchema, TICKET_REPORT_TABLE};