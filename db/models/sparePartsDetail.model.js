const { Model, DataTypes, Sequelize} = require('sequelize');
const { MOTORIZED_TABLE} = require('./motorized.model');
const { SPARE_PARTS_TABLE } = require('./spareParts.model');


const SPARE_PARTS_DETAIL_TABLE = 'spare_parts_detail';


const SparePartsDetailSchema = {
    id: {
        allowNull:false,
        autoIncrement: true,
        primaryKey:true,
        type: DataTypes.INTEGER
    },
    amount:{
        allowNull:false,
        type: DataTypes.INTEGER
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
    sparePartsId:{
        field:'spare_parts_id',
        allowNull:false,
        type:DataTypes.INTEGER,
        references:{
            model:SPARE_PARTS_TABLE,
            key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
    },
    createdAt:{
        allowNull:false,
        type: DataTypes.DATE,
        field: 'create_at',
        defaultValue: Sequelize.NOW
    },
};




class SparePartsDetail extends Model{
    static associate(models){
        //
    };
    static config(sequelize){
        return{
            sequelize,
            tableName: SPARE_PARTS_DETAIL_TABLE,
            modelName: 'SparePartsDetail',
            timestamps: false
        }
    }

};

module.exports = {SparePartsDetail, SparePartsDetailSchema, SPARE_PARTS_DETAIL_TABLE}; 