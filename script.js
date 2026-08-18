// task 1

let name = "Arun";
let age = 21;
let department = "ECE";
let cgpa = 8.5;

console.log("Name: " + name);
console.log("Age: " + age);
console.log("Department: " + department);
console.log("CGPA: " + cgpa);

console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Department: ${department}`);
console.log(`CGPA: ${cgpa}`);


// task 2

let a = 20;
let b = 10;

console.log("Ad:", a + b);
console.log("Sub:", a - b);
console.log("Mul:", a * b);
console.log("Div:", a / b);
console.log("Mod:", a % b);
console.log("Pwr:", a ** b);


// task 3

let voteAge = Number(prompt("Enter your age:"));

if (voteAge >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}


// task 4

let mark = Number(prompt("Enter your marks:"));

if (mark >= 90 && mark <= 100) {
    console.log("A");
} else if (mark >= 80) {
    console.log("B");
} else if (mark >= 70) {
    console.log("C");
} else if (mark >= 60) {
    console.log("D");
} else if (mark >= 0) {
    console.log("Fail");
} else {
    console.log("Invalid marks");
}


// task 5

let crctusrnm = "admin";
let correctPassword = "1234";

let usrnm = prompt("Enter username:");
let password = prompt("Enter password:");

if (usrnm === crctusrnm && password === correctPassword) {
    console.log("Login successful");
} else if (usrnm !== crctusrnm && password !== correctPassword) {
    console.log("Invalid credentials");
} else if (usrnm !== crctusrnm) {
    console.log("Invalid usrname");
} else {
    console.log("Invalid password");
}


// task 6

let balance = 10000;
let withdrawal = Number(prompt("Enter withdrawal amount:"));

if (withdrawal <= 0) {
    console.log("Amount must be greater than 0");
} else if (withdrawal > balance) {
    console.log("Insufficient balance");
} else if (withdrawal % 100 !== 0) {
    console.log("Amount must be a multiple of 100");
} else {
    balance = balance - withdrawal;
    console.log("Withdrawal successful");
    console.log("Remaining balance:", balance);
}


// task 7

let num = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


// task 8

let num1 = Number(prompt("Enter a number:"));
let rev = 0;

while (num1 > 0) {
    let digit = num1 % 10;
    rev = rev * 10 + digit;
    num1 = Math.floor(num1 / 10);
}

console.log("Reverse:", rev);


// task 9

let correctOTP = 1234;
let attempts = 0;
let vrfd = false;

while (attempts < 3) {

    let otp = Number(prompt("Enter OTP:"));

    if (otp === correctOTP) {
        console.log("OTP verified");
        vrfd = true;
        break;
    } else {
        attempts++;

        if (attempts < 3) {
            console.log("Try again");
        }
    }
}

if (vrfd === false) {
    console.log("Account blocked");
}


// task 10

function caleSalary(basicSalary, bonus) {
    return basicSalary + bonus;
}

console.log(caleSalary(30000, 5000));


// task 11

function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b) {
    return a / b;
}

console.log(add(20, 10));
console.log(sub(20, 10));
console.log(mul(20, 10));
console.log(div(20, 10));


// task 12

function checkEligibility(age, height, weight) {

    if (age >= 21 && height >= 170 && weight >= 70) {
        return "Eligible";
    } else {
        return "Not eligible";
    }
}

console.log(checkEligibility(22, 175, 75));
console.log(checkEligibility(20, 175, 75));


// task 13

let cart = ["laptop", "Mouse", "Keyboard"];

cart.push("Monitr");
cart.splice(1, 1);
cart.unshift("headset");
cart.pop();

console.log(cart);


// task 14

let number= [10, 45, 23, 89, 12, 67];

let max = number[0];

for (let num of number) {
    if (num > max) {
        max = num;
    }
}

console.log("Maximum:", max);


// task 15

let nums = [1, 2, 3, 2, 4, 1, 5];
let unique = [];

for (let num of nums) {
    if (!unique.includes(num)) {
        unique.push(num);
    }
}

console.log(unique);


// task 16

let employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 50000 },
    { name: "Kumar", salary: 25000 },
    { name: "Ravi", salary: 70000 }
];

let highSal = employees.filter(function(emp) {
    return emp.salary >= 40000;
});

console.log(highSal);


// task 17

let newSal = employees.map(function(emp) {

    if (emp.salary < 40000) {
        return {
            ...emp,
            salary: emp.salary + 5000
        };
    } else {
        return {
            ...emp,
            salary: emp.salary + 10000
        };
    }

});

console.log(newSal);


// task 18

let totalSal = employees.reduce(function(total, emp) {
    return total + emp.salary;
}, 0);

console.log("Total salary:", totalSal);


// task 19

let aboveOneLakh = employees.some(function(emp) {
    return emp.salary > 100000;
});

let allAboveTwenty = employees.every(function(emp) {
    return emp.salary >= 20000;
});

console.log("Anyone above 100000:", aboveOneLakh);
console.log("Everyone above 20000:", allAboveTwenty);


// tsk 20

let empList = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 35000
    },
    {
        id: 102,
        name: "Bala",
        department: "HR",
        salary: 45000
    },
    {
        id: 103,
        name: "Kumar",
        department: "IT",
        salary: 60000
    }
];


// names

empList.forEach(function(employee) {
    console.log(employee.name);
});


// IT emp

let itEmployees = empList.filter(function(employee) {
    return employee.department === "IT";
});

console.log(itEmployees);


// 10% increase

let increaseSal = empList.map(function(employee) {
    return {
        ...employee,
        salary: employee.salary * 1.10
    };
});

console.log(increaseSal);


// find 45000

let found = empList.find(function(employee) {
    return employee.salary === 45000;
});

console.log(found);


// ttl sal

let total = empList.reduce(function(sum, employee) {
    return sum + employee.salary;
}, 0);

console.log("Total:", total);


// above 50000

let aboveFifty = empList.some(function(emplo) {
    return emplo.salary > 50000;
});

console.log("Above 50000:", aboveFifty);


// everyone above 20000

let allAbove = empList.every(function(employeeeee) {
    return employeeeee.salary > 20000;
});

console.log("Everyone above 20000:", allAbove);


// sort

let sorted = [...empList].sort(function(a, b) {
    return b.salary - a.salary;
});

console.log(sorted);


// destructurg

empList.forEach(function(emp) {

    let { name, salary } = emp;

    console.log("Name:", name);
    console.log("Salary:", salary);
});

// sprd

let newEmpl = [...empList];

console.log(newEmpl);