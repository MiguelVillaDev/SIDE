const { Model, DataTypes, Sequelize} = require('sequelize');


const CONDITION_TABLE = 'condition';

const ConditionSchema = {
    id:{
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        type:DataTypes.INTEGER
    },
    name:{
        allowNull:false,
        type:DataTypes.STRING
    },
    description:{
        allowNull:false,
        type:DataTypes.TEXT
    }

};




class Condition extends Model {

    static associate (models){
        this.hasMany(models.Motorized, {
            as:'motorized',
            foreignKey:'conditionID'
        });
        this.hasMany(models.NonMotorized, {
            as:'non_motorized',
            foreignKey:'conditionID'
        });
    };

    static config (sequelize){
        return{
            sequelize,
            tableName:CONDITION_TABLE,
            modelName:'Condition',
            timestamps: false
        }
    }
};

module.exports = { Condition, ConditionSchema, CONDITION_TABLE};

