import * as fs from "fs/promises";
const DATA_FILE = "./data/data.json";



export async function getAll() {
    // return all data from file
    try {
        let dataTxt = await fs.readFile(DATA_FILE);
        return JSON.parse(dataTxt);
    } catch (err) {
        if (err.code === "ENOENT") {
            // file does not exits
            await save([]); // create a new file with empty array
            return []; // return empty array
        } // // cannot handle this exception, so rethrow
        else throw err;
    }
}

export function incrementId(specificArray) {
    let highestId = specificArray.reduce(
        (maxId, curr) =>
            Math.max(maxId, parseInt(curr.id, 10)), 0);
    let newId = highestId + 1;
    return newId;

}

export async function save(data) {
    const dataJSON = JSON.stringify(data, null, 4);
    await fs.writeFile(DATA_FILE, dataJSON);
}