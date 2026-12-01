
const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");

const app = yargs(hideBin(process.argv));
const datadetil = require("./datadetil");

app.command({
    command: "add",
    describe: "Add a person",
    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "number"
        },
        fname: {
            describe: "First name",
            demandOption: true,
            type: "string"
        },
        lname: {
            describe: "Last name",
            demandOption: true,
            type: "string"
        },
        age: {
            describe: "Age",
            demandOption: true,
            type: "number"
        },
        city: {
            describe: "City",
            demandOption: true,
            type: "string"
        }
    },
    handler(argv) {
        datadetil.addPerson(
            argv.id,
            argv.fname,
            argv.lname,
            argv.age,
            argv.city
        );
    }
});

app.command({
    command: "list",
    describe: "Display all people",
    handler() {
        datadetil.listData();
    }
});

app.command({
    command: "read",
    describe: "Display a person by ID",
    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "number"
        }
    },
    handler(argv) {
        datadetil.readData(argv.id);
    }
});

app.command({
    command: "delete",
    describe: "Delete a person by ID",
    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "number"
        }
    },
    handler(argv) {
        datadetil.deleteData(argv.id);
    }
});

app.command({
    command: "deleteAll",
    describe: "Delete all people",
    handler() {
        datadetil.deleteAllData();
    }
});


app.command({
    command: "fullName",
    describe: "Display full name and city",
    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "number"
        }
    },
    handler(argv) {
        datadetil.readFullName(argv.id);
    }
});

app.demandCommand(1, "Please enter a command.");
app.help();
app.parse();
