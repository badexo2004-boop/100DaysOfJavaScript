const prompt = require("prompt-sync")();
let seats = [
    [false, false, false, false, false],
    [false, false, false, false, false]
];

let planeFull = false;

while (planeFull === false) {
    let choice = prompt("Type 1 for First Class, 2 for Economy, 0 to stop.");

    if (choice === "0" || choice === null) {
        planeFull = true;
    } else if (choice === "1" || choice === "2") {
        let row = 0;
        let base = 1;
        let name = "First Class";
        if (choice === "2") {
            row = 1;
            base = 6;
            name = "Economy";
        }

        let column = -1;
        for (let columnIndex = 0; columnIndex <= 4; columnIndex++) {
            if (seats[row][columnIndex] === false && column === -1) {
                column = columnIndex;
            }
        }

        if (column === -1) {
            let answer = prompt(name + " is full. Accept the other section? Type yes or no.");
            if (answer === "yes") {
                row = 1 - row;
                base = 1;
                name = "First Class";
                if (row === 1) {
                    base = 6;
                    name = "Economy";
                }
                for (let columnIndex = 0; columnIndex <= 4; columnIndex++) {
                    if (seats[row][columnIndex] === false && column === -1) {
                        column = columnIndex;
                    }
                }
            }
        }

        if (column === -1) {
            console.log("Next flight leaves in 3 hours.");
        } else {
            seats[row][column] = true;
            console.log("BOARDING PASS - " + name + " - Seat " + (base + column));
        }

        let allTaken = true;
        for (let rowIndex = 0; rowIndex <= 1; rowIndex++) {
            for (let columnIndex = 0; columnIndex <= 4; columnIndex++) {
                if (seats[rowIndex][columnIndex] === false) {
                    allTaken = false;
                }
            }
        }
        if (allTaken === true) {
            console.log("Plane is full. Next flight leaves in 3 hours.");
            planeFull = true;
        }
    } else {
        console.log("Type 1 or 2.");
    }
}
