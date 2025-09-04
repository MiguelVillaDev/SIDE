const { models } = require('../../../libs/sequelize.cnx');

class UserService {

  async find() {
    const users = await models.User.findAll();
    return users;
  };

  async findOne (id){
    const OneUser = await models.User.findByPk(id);
    return OneUser;
  };


  async create (data){
    const user = await models.User.create(data);
    return user;
  };

  async update (id, data){
    const user = await this.findOne(id);
    const change = await user.update(data);
    return change;
  };

  async delete (id){
    const user = await this.findOne(id);
    await user.destroy();
    return id;
  }
}

module.exports = UserService;
