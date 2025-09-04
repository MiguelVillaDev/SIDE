const { Model, DataTypes, Sequelize} = require('sequelize');


const HOUROMETER_TABLE = 'hourometer';

const HourometerSchema = {
    id:{
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        type: DataTypes.INTEGER
    },
    hour:{
        allowNull:false,
        type: DataTypes.INTEGER
    },
    createdAt:{
        allowNull:false,
        type:DataTypes.INTEGER,
        field:'created_at',
        defaultValue: Sequelize.NOW
    },
}

class Hourometer extends Model {

    static associate (models){
        //
    }

    static config (sequelize){
        return{
            sequelize,
            tableName: HOUROMETER_TABLE,
            modelName: 'Hourometer',
            timestamps: false
        }
    }

};

module.exports = { Hourometer, HourometerSchema, HOUROMETER_TABLE};