const prompt = require("prompt-sync")();
let seats = [
    [false, false, false, false, false],
    [false, false, false, false, false]
];

let planeFull = false;

while (planeFull === false) {

    let choice = Number(prompt("Please type 1 for First Class and Please type 2 for Economy. Type 0 to stop."));

    if (choice === 0) {
        console.log("Thank you. Goodbye.");
        planeFull = true;
    } else if (choice === 1) {
        let seatColumn = -1;

        for (let column = 0; column <= 4; column++) {
            if (seats[0][column] === false && seatColumn === -1) {
                seatColumn = column;
            }
        }

        if (seatColumn !== -1) {
            seats[0][seatColumn] = true;
            console.log("********** BOARDING PASS **********");
            console.log("Section: First Class");
            console.log("Seat Number: " + (seatColumn + 1));
            console.log("***********************************");
        } else {
            let answer = prompt("First Class is full. Is it acceptable to be placed in Economy? Type yes or no.");

            if (answer === "yes") {
                let otherColumn = -1;
                for (let column = 0; column <= 4; column++) {
                    if (seats[1][column] === false && otherColumn === -1) {
                        otherColumn = column;
                    }
                }

                if (otherColumn !== -1) {
                    seats[1][otherColumn] = true;
                    console.log("********** BOARDING PASS **********");
                    console.log("Section: Economy");
                    console.log("Seat Number: " + (otherColumn + 6));
                    console.log("***********************************");
                } else {
                    console.log("Next flight leaves in 3 hours.");
                }
            } else {
                console.log("Next flight leaves in 3 hours.");
            }
        }
    } else if (choice === 2) {
        let seatColumn = -1;

        for (let column = 0; column <= 4; column++) {
            if (seats[1][column] === false && seatColumn === -1) {
                seatColumn = column;
            }
        }

        if (seatColumn !== -1) {
            seats[1][seatColumn] = true;
            console.log("********** BOARDING PASS **********");
            console.log("Section: Economy");
            console.log("Seat Number: " + (seatColumn + 6));
            console.log("***********************************");
        } else {
            let answer = prompt("Economy is full. Is it acceptable to be placed in First Class? Type yes or no.");

            if (answer === "yes") {
                let otherColumn = -1;
                for (let column = 0; column <= 4; column++) {
                    if (seats[0][column] === false && otherColumn === -1) {
                        otherColumn = column;
                    }
                }

                if (otherColumn !== -1) {
                    seats[0][otherColumn] = true;
                    console.log("********** BOARDING PASS **********");
                    console.log("Section: First Class");
                    console.log("Seat Number: " + (otherColumn + 1));
                    console.log("***********************************");
                } else {
                    console.log("Next flight leaves in 3 hours.");
                }
            } else {
                console.log("Next flight leaves in 3 hours.");
            }
        }
    } else {
        console.log("Invalid choice. Please type 1 or 2.");
    }

    let allTaken = true;
    for (let row = 0; row <= 1; row++) {
        for (let column = 0; column <= 4; column++) {
            if (seats[row][column] === false) {
                allTaken = false;
            }
        }
    }

    if (allTaken === true) {
        console.log("Plane is now full. Next flight leaves in 3 hours.");
        planeFull = true;
    }
}
