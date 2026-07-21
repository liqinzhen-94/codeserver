const sequelize = require('../config/db')
const Sequelize = require('sequelize')
const moment = require('moment')

// prop:'name','age','sexlabel','birth','addr'
const user = sequelize.define(
    'user',
    {
        id: {
            type: Sequelize.INTEGER(11),
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            allowNull: false,
            type: Sequelize.STRING(255),
        },
        age: {
            type: Sequelize.INTEGER,
            defaultValue: 0,
        },
        sex: Sequelize.STRING,
        birth: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW,
            get() {
                return moment(this.getDataValue('birth')).format('YYYY-MM-DD HH:mm')
            }
        },
        createdAt: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW,
            get() {
                return moment(this.getDataValue('createdAt')).format('YYYY-MM-DD HH:mm')
            }
        },
        updatedAt: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW,
            get() {
                return moment(this.getDataValue('updatedAt')).format('YYYY-MM-DD HH:mm')
            }
        },
        addr: Sequelize.STRING
    }
)
module.exports = user
