var readLineSync = require('readline-sync');

var employees = [];

// loop for at least 3 employees
for (var i = 0; i < 3; i++) {

    console.log("\nEnter information for Employee " + (i + 1));

    var name = readLineSync.question("Name: ");

    var wage = readLineSync.questionFloat("Hourly Wage: ");
    while (wage <= 0) {
        console.log("Invalid wage. Must be positive.");
        wage = readLineSync.questionFloat("Hourly Wage: ");
    }

    var hours = readLineSync.questionFloat("Hours Worked: ");
    while (hours < 0 || hours > 80) {
        console.log("Invalid hours. Must be between 0 and 80.");
        hours = readLineSync.questionFloat("Hours Worked: ");
    }

    var regularPay = 0;
    var overtimePay = 0;

    if (hours <= 40) {
        regularPay = hours * wage;
    } else {
        regularPay = 40 * wage;
        overtimePay = (hours - 40) * wage * 1.5;
    }

    var totalPay = regularPay + overtimePay;

    var employee = {
        name: name,
        hours: hours,
        regularPay: regularPay,
        overtimePay: overtimePay,
        totalPay: totalPay
    };

    employees.push(employee);
}

var highestPaid = employees[0];

for (var i = 1; i < employees.length; i++) {
    if (employees[i].totalPay > highestPaid.totalPay) {
        highestPaid = employees[i];
    }
}

console.log("\n===== PAYROLL REPORT =====");

for (var i = 0; i < employees.length; i++) {
    console.log("\nName: " + employees[i].name);
    console.log("Hours: " + employees[i].hours);
    console.log("Regular Pay: $" + employees[i].regularPay.toFixed(2));
    console.log("Overtime Pay: $" + employees[i].overtimePay.toFixed(2));
    console.log("Total Pay: $" + employees[i].totalPay.toFixed(2));

    if (employees[i].name === highestPaid.name) {
        console.log("*** HIGHEST PAID EMPLOYEE ***");
    }
}