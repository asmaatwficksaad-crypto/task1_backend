
const fs = require("fs");

const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync("datadetil.json").toString();
        return JSON.parse(dataJson);
    } catch {
        return [];
    }
};

const saveAllData = (allData) => {
    fs.writeFileSync("datadetil.json", JSON.stringify(allData, null, 2));
};

const addPerson = (id, fname, lname, age, city) => {
    const allData = loadInfo();

    if (allData.length >= 10) {
        console.log("You can only add 10 people.");
        return;
    }

    const duplicatedData = allData.find((obj) => obj.id === id);

    if (duplicatedData) {
        console.log("ERROR: ID already exists.");
        return;
    }

    allData.push({ id, fname, lname, age, city });
    saveAllData(allData);

    console.log("Person added successfully.");
};

const listData = () => {
    const allData = loadInfo();

    if (allData.length === 0) {
        console.log("No people found.");
        return;
    }

    allData.forEach((obj) => {
        console.log(obj);
    });
};

const readData = (id) => {
    const allData = loadInfo();

    const person = allData.find((obj) => obj.id === id);

    if (person) {
        console.log(person);
    } else {
        console.log("ID not found.");
    }
};

const deleteData = (id) => {
    const allData = loadInfo();

    const newData = allData.filter((obj) => obj.id !== id);

    if (newData.length === allData.length) {
        console.log("ID not found.");
        return;
    }

    saveAllData(newData);
    console.log("Person deleted successfully.");
};

const deleteAllData = () => {
    saveAllData([]);
    console.log("All people deleted successfully.");
};

const readFullName = (id) => {
    const allData = loadInfo();

    const person = allData.find((obj) => obj.id === id);

    if (person) {
        console.log(`Full Name: ${person.fname} ${person.lname}`);
        console.log(`City: ${person.city}`);
    } else {
        console.log("ID not found.");
    }
};

module.exports = {
    addPerson,
    listData,
    readData,
    deleteData,
    deleteAllData,
    readFullName
};
