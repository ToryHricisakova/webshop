import { getAll, incrementId, save } from './webshop/client/API/utilityFunctions/utilityFunctions.js';


export async function getUserById(id) {
    let dataArray = await getAll();
    let users = dataArray.users;
    return users.find(
        user => user.id === id);
}

export async function addUser(newUser) {
    // create a new product
    let dataArray = await getAll();

    newUser = { id: incrementId(dataArray.users), ...newUser };
    dataArray.users.push(newUser);
    await save(dataArray);
    return newUser.id;
}

export async function removeUser(id) {
    // delete existing user
    let dataArray = await getAll();
    let index = findUser(dataArray, id); // findIndex
    if (index === -1)
        throw new Error(`Product with ID:${id} doesn't exist`);
    else {
        dataArray.users.splice(index, 1); // remove product from array
        await save(dataArray);
    }
}

function findUser(dataArray, id) {
    // return index of product
    return dataArray.users.findIndex(
        (currUser) => currUser.id === id
    );
}