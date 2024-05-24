import * as userDataModel from "./userDataModel.js";


export async function getUser(req, res) {
    try {
        let id = parseInt(req.params.id)
        let category = await userDataModel.getUserById(id)
        res.json(category)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function postUser(req, res){
    try {
        let newUser = req.body;
        let id = await userDataModel.addUser(newUser);
        res.status(201).json(id);
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function deleteUser(req, res) {
    try {
        let id = parseInt(req.params.id)
        await userDataModel.removeUser(id);
        res.status(204).send();
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}