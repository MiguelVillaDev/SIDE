const { Model, DataTypes, Sequelize} = require('sequelize');
const { CONDITION_TABLE } = require('./condition.model');


const MOTORIZED_TABLE = 'motorized';

const MotorizedSchema = {
    id:{
        allowNull:false,
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:true
    },
    name:{
        allowNull:false,
        type:DataTypes.STRING
    },
    number:{
        allowNull:false,
        type:DataTypes.INTEGER,
        unique:true,
    },
    model:{
        allowNull:false,
        type:DataTypes.STRING
    },
    type:{
        allowNull:false,
        type:DataTypes.STRING
    },
    image:{
        allowNull:true,
        type:DataTypes.TEXT
    },
    serialNumber:{
        allowNull:true,
        type:DataTypes.STRING,
        field:'serial_number'
    },
    registration:{
        allowNull:true,
        type:DataTypes.STRING,
        unique:true
    },
    createdAt:{
        allowNull:false,
        type:DataTypes.DATE,
        field:'created_at',
        defaultValue: Sequelize.NOW
    },
    conditionId:{
        field:'condition_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
            model:CONDITION_TABLE,
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'SET NULL'
    }

};

class Motorized extends Model {

    static associate (models){
        this.hasMany(models.TicketReport,{
            as:'ticket_report',
            foreignKey:'motorizedId'
        });

        this.belongsTo(models.Condition, {as:'condition'});

        this.belongsToMany(models.SpareParts,{
            as:'parts',
            through: models.SparePartsDetail,
            foreignKey:'motorizedId',
            otherKey: 'sparePartsId'
        });

        this.belongsToMany(models.Hourometer,{
            as: 'hourometer',
            through: models.MotorizedHourometer,
            foreignKey: 'motorizedId',
            otherKey: 'hourometerId'

        });

    };


    static config (sequelize){
        return{
            sequelize,
            tableName:MOTORIZED_TABLE,
            modelName: 'Motorized',
            timestamps: false

        }
    }
};

module.exports = { Motorized, MotorizedSchema, MOTORIZED_TABLE};