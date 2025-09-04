const { Model, DataTypes, Sequelize} = require('sequelize');

const { TICKET_REPORT_TABLE } = require('./ticket.report.model')


const RESOLUTION_TABLE = 'resolution';

const ResolutionSchema = {
    id:{
        allowNull:false,
        autoIncrement: false,
        primaryKey:true,
        type:DataTypes.INTEGER
    },
    description:{
        allowNull:false,
        type:DataTypes.TEXT,
    },
    responsibleName:{
        allowNull:false,
        type:DataTypes.STRING,
        field:'responsible_name'
    },
    company:{
        allowNull:false,
        type:DataTypes.STRING
    },
    receivedBy:{
        allowNull:false,
        type:DataTypes.STRING,
        field:'received_by'
    },
    satisfied:{
        allowNull:false,
        type:DataTypes.BOOLEAN
    },
    remarks:{
        allowNull:true,
        type:DataTypes.TEXT
    },
    createdAt:{
        allowNull:false,
        type:DataTypes.DATE,
        field:'created_at',
        defaultValue: Sequelize.NOW
    },
    ticketReportId:{
        field:'ticket_report_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
                model:TICKET_REPORT_TABLE,
                key:'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    }
};

class Resolution extends Model{

    static associate(models){
        this.belongsTo(models.TicketReport, {as:'ticket_report'});
    }

    static config(sequelize){
        return{
            sequelize,
            tableName:RESOLUTION_TABLE,
            modelName: 'Resolution',
            timestamps:false
        }
    }
};

module.exports = { Resolution, ResolutionSchema, RESOLUTION_TABLE};