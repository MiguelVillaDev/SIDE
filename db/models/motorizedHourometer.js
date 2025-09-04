const { Model, DataTypes, Sequelize} = require('sequelize');
const { MOTORIZED_TABLE} = require('./motorized.model');
const { HOUROMETER_TABLE } = require('./hourometer.model');


const MOTORIZED_HOUROMETER_TABLE = 'motorized_hourometer';

const MotorizedHourometerSchema = {
    id:{
        autoIncrement:true,
        allowNull:false,
        type:DataTypes.INTEGER,
        primaryKey: true
    },
    motorizedId:{
        field: 'motorized_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
            model:MOTORIZED_TABLE,
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'SET NULL'
    },
    hourometerId:{
        field: 'hourometer_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
            model:HOUROMETER_TABLE,
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete: 'SET NULL'
    },
};


class MotorizedHourometer extends Model{
    static associate(models){
        //
    };
    static config(sequelize){
        return{
            sequelize,
            tableName: MOTORIZED_HOUROMETER_TABLE,
            modelName: 'MotorizedHourometer',
            timestamps: false
        }
    }

};

module.exports = {MotorizedHourometer, MotorizedHourometerSchema, MOTORIZED_HOUROMETER_TABLE}; 