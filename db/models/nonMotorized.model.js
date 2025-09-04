const { Model, DataTypes, Sequelize} = require('sequelize');
const { CONDITION_TABLE } = require('./condition.model');

const NONMOTORIZED_TABLE = 'non_motorized';

const NonMotorizedSchema = {
    id:{
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        type:DataTypes.INTEGER
    },
    type:{
        allowNull:false,
        type:DataTypes.STRING
    },
    number:{
        allowNull:false,
        type:DataTypes.STRING,
        unique:true
    },
    image:{
        allowNull:true,
        type:DataTypes.TEXT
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

class NonMotorized extends Model {

    static associate (models) {
        this.hasMany(models.TicketReport, {
            as:'ticket_report',
            foreignKey:'nonMotorizedId'
        });
        this.belongsTo(models.Condition, {as:'condition'})
    };

    static config (sequelize){
        return{
            sequelize,
            tableName: NONMOTORIZED_TABLE,
            modelName:'NonMotorized',
            timestamps: false
        }
    }
};

module.exports = { NonMotorized, NonMotorizedSchema, NONMOTORIZED_TABLE};