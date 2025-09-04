const UserService = require('../model/model.users')
const model = new UserService();


const getUsers = async (req, res) => {
    try {
        const users = await model.find();
        res.json(users);
    } catch (err) {
        console.log(err);
    }
};

const getOneUser = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await model.findOne(id);
        res.json(user);
    } catch (erro) {
        console.log(erro);
    }
};


const createUser = async (req, res) => {
    try {
        const data = req.body;
        const newUser = await model.create(data);
        res.status(201).json(newUser);

    } catch (error) {
        console.log(error);
    };
}


const updateUser = async (req, res) =>{
    try {
        const {id} = req.params;
        const data = req.body;
        const updateUser = await model.update(id, data);
        res.json(updateUser);
    } catch (error) {
        console.log(error);
    };

};


const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await model.delete(id);
        res.json(user);
    } catch (error) {
        console.log(error);
    }
}


module.exports = { getUsers, getOneUser, createUser, updateUser, deleteUser};