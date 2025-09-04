const { Model, DataTypes, Sequelize} = require('sequelize');


const SPARE_PARTS_TABLE = 'spare_parts'

const SparePartsSchema = {
    id:{
        autoIncrement:true,
        primaryKey:true,
        allowNull:false,
        type:DataTypes.INTEGER
    },
    name:{
        allowNull:false,
        type:DataTypes.STRING,
    },
    condition:{
        allowNull:false,
        type:DataTypes.STRING,
    },
    description:{
        allowNull:true,
        type:DataTypes.TEXT
    },
    createdAt:{
        allowNull:false,
        type:DataTypes.DATE,
        field:'created_at',
        defaultValue: Sequelize.NOW
    }
};

class SpareParts extends Model{

    static associate (models){
        //
    };

    static config (sequelize){
        return{
            sequelize,
            tableName:SPARE_PARTS_TABLE,
            modelName:'SpareParts',
            timestamps:false
        }
    }
}

module.exports = { SpareParts, SPARE_PARTS_TABLE, SparePartsSchema };