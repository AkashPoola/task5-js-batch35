//task1//
function getYearlySalary(monthlySalary) {
    return monthlySalary * 12;
}

let yearlySalary = getYearlySalary(45000);
console.log("Yearly Salary : ₹" + yearlySalary);

//task2//
function checkResult(marks) {
    if (marks >= 35) {
        return "Pass";
    } else {
        return "Fail";
    }
}

let result = checkResult(72);
console.log(result);

//task3//
function calculateBill(price, quantity) {
    return price * quantity;
}

let totalBill = calculateBill(180, 3);
console.log("Total Bill : ₹" + totalBill);

//task4//
function welcomeEmployee(employeeName, department) {
    console.log("Welcome " + employeeName);
    console.log("Department : " + department);
}

welcomeEmployee("Akash", "Development");

//task5//
function calculateFinalAmount(price, discount) {
    return price - discount;
}

let finalAmount = calculateFinalAmount(5000, 500);
console.log("Final Amount : ₹" + finalAmount);

//task6//
function loadingDashboard() {
    console.log("Loading Dashboard...");
}

function login(callback) {
    console.log("Login Successful");
    callback();
}

login(loadingDashboard);

//task7//
function orderReceived(callback) {
    console.log("Order Received");
    callback();
}

function preparingFood(callback) {
    console.log("Preparing Food");
    callback();
}

function outForDelivery(callback) {
    console.log("Out for Delivery");
    callback();
}

function delivered() {
    console.log("Delivered");
}

orderReceived(function () {
    preparingFood(function () {
        outForDelivery(function () {
            delivered();
        });
    });
});

//task8//
function* luckyDraw() {
    yield "10%";
    yield "20%";
    yield "50%";
    return "Better Luck Next Time";
}

let coupon = luckyDraw();

console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);

//task9//
function bonus(salary) {
    return function (bonusAmount) {
        console.log("Total Salary : " + (salary + bonusAmount));
    };
}

bonus(50000)(5000);

//task10//
let employeePersonal = {
    name: "Akash",
    age: 25
};

let employeeOffice = {
    department: "Development",
    salary: 45000
};

let employeeDetails = {
    ...employeePersonal,
    ...employeeOffice
};


console.log(employeeDetails);

//task11//
let cart1 = ["Shoes", "Watch"];
let cart2 = ["Bag", "Cap"];

let finalCart = [...cart1, ...cart2];

console.log(finalCart);

//task12//
function student(studentName, ...marks) {
    let totalMarks = 0;

    for (let i = 0; i < marks.length; i++) {
        totalMarks += marks[i];
    }

    let average = totalMarks / marks.length;

    console.log("Student : " + studentName);
    console.log("Total Marks : " + totalMarks);
    console.log("Average : " + average);
}

student("Akash", 90, 85, 88, 95);

//task13//
let product = {
    gadget: "Laptop",
    price: 50000,
    brand: "Dell",
    stock: 10
};

let { gadget, price } = product;

console.log("Name : " + gadget);
console.log("Price : " + price);

//task14//
let customer = [212, "Akash", "Hyderabad", 9876543210];

let [idof, nameof, city] = customer;

console.log("ID : " + idof);
console.log("Name : " + nameof);
console.log("City : " + city);

//task15//
let cart = ["Mobile", "Laptop"];

cart.push("Headphone");

console.log(cart);

//task16//
let a1 = ["mouse", "bottle", "bench"];

a1.pop();

console.log(a1);

//task17//
let employe = ["Akash", "Adithya", "kiran", "shashi"];

employe.splice(2, 1, "Akash");

console.log(employe);

//task18//
let products = ["touchpad", "screen", "Monitor", "Laptop"];

let isAvailable = products.includes("Laptop");

console.log(isAvailable);

//task19//
let salaries = [25000, 45000, 30000, 70000];

salaries.sort(function (a, b) {
    return a - b;
});

console.log(salaries);

//task20//
let messages = ["Hi", "Hello", "How are you?", "Good Morning"];

messages.reverse();

console.log(messages);

//bonus task//
let employees = [
    { id: 101, names: "sathish", salary: 20000 },
    { id: 102, names: "vishnu", salary: 35000 },
    { id: 103, names: "Akash", salary: 30000 }
];


employees.push({
    id: 104,
    employeeName: "manoj",
    salary: 60000
});


console.log("Employees:");
console.log(employees);

let employeeById = employees.find(function(employee) {
    return employee.id === 102;
});
console.log("Search by ID:", employeeById);

let totalSalary = employeeById.salary + 5000;
console.log("Salary with Bonus:", totalSalary);


employees.pop();
console.log("After Removing:");
console.log(employees);


employees.sort(function(a, b) {
    return a.salary - b.salary;
});
console.log("Sorted by Salary:");
console.log(employees);


let employeeByName = employees.find(function(employee) {
    return employee.names === "Akash";
});
console.log("Search by Name:", employeeByName);

let { id, names, salary } = employeeByName;

console.log("ID:", id);
console.log("Name:", names);
console.log("Salary:", salary);