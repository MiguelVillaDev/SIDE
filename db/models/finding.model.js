const { Model, DataTypes, Sequelize} = require('sequelize');


const FINDING_TABLE = 'finding';

const FindingSchema = {
    id:{
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        type: DataTypes.INTEGER
    },
    type:{
        allowNull:false,
        type: DataTypes.STRING
    },
    description:{
        allowNull:false,
        type: DataTypes.TEXT
    },
    createdAt:{
        allowNull:false,
        type:DataTypes.DATE,
        field:'created_at',
        defaultValue: Sequelize.NOW
    }
};

class Finding extends Model {
    
    static associate (models){
        this.hasMany(models.TicketReport, {
            as:'ticket_report',
            foreignKey:'findingId'
        });
    }
    static config(sequelize){
        return{
            sequelize,
            tableName: FINDING_TABLE,
            modelName: 'Finding',
            timestamps: false
        }
    }
}

module.exports = { Finding, FindingSchema, FINDING_TABLE};