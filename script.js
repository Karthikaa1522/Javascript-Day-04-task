Task 1 — Smart Attendance Checker
Concept:
if else
logical operator
function
Scenario:
A student can enter exam hall only if:
attendance >= 75
fees paid = true
Expected:
Allowed for Exam
Otherwise:
Not Allowed

function checkExam (attendance, feesPaid) 
{
    if (attendance >= 75 && feesPaid == true)
   {
    console.log("Allowed for Exam");
    } else
 {
     console.log("Not Allowed");
    }
}

checkExam (80, true);


Task 2 — Mobile Password Strength Checker
Concept:
string
conditions
Requirement:
Check password:
minimum 8 characters
should contain number
should contain uppercase
Example:
Abc12345
Output:
Strong Password


let password = "Abc12345";

if (password.length >= 8 &&
    password.match(/[0-9]/) &&
    password.match(/[A-Z]/)) 
    {
    console.log("Strong Password");
} else 
    {
    console.log("Weak Password");
}


Task 3 — Find Second Largest Number
Concept:
loop
conditions
variables
Input:
[10,50,80,20,90,70]
Output:
80


let arr = [10,50,80,20,90,70];

let largest = 0;
let second = 0;

for (let i = 0; i < arr.length; i++)
     {
    if (arr[i] > largest)
         {
        second = largest;
        largest = arr[i];
    } 
    else if
    {
         (arr[i] > second && arr[i] != largest)
         {
        second = arr[i];
    }
}

console.log(second);


Task 4 — Bus Seat Booking System
Concept:
array
loop
conditions
Requirement:
Create 10 seats.
If seat booked:
Seat Already Booked
Else:
Seat Booked Successfully


let seats = [1,2,3,4,5,6,7,8,9,10];
let seat = 5;

if (seats.includes(seat))
     {
    console.log("Seat Booked Successfully");
}
 else
     {
    console.log("Seat Already Booked");
}


Task 5 — ATM Cash Withdraw Logic
Concept:
function
return
conditions
Rules:
balance = 10000
user cannot withdraw more than balance
minimum balance should maintain 1000
Example:
Withdraw:
9500
Output:
Insufficient Balance

function withdraw(amount) 
{
    let balance = 10000;

    if (amount > balance || balance - amount < 1000) 
        {
        return "Insufficient Balance";
    } 
    else
         {
        return "Withdraw Success";
    }
}

console.log(withdraw(9500));


Task 6 — Product Search Engine
Concept:
array
for of
string methods
Requirement:
Search product from array.
Example:
["iphone","samsung","realme","oppo"]
Search:
realme
Output:
Product Found

let products = ["iphone","samsung","realme","oppo"];
let search = "realme";

for (let products) 
    {
    if (products == search)
         {
        console.log("Product Found");
    }
}



Task 7 — Voting Eligibility System
Concept:
nested if
logical operators
Rules:
Person can vote only if:
age >= 18
has voter id
citizenship = Indian


let age = 20;
let voterId = true;
let citizenship = "Indian";

if (age >= 18)
     {
    if (voterId == true && citizenship == "Indian") 
        {
        console.log("Eligible to Vote");
    } else 
        {
        console.log("Not Eligible");
    }
} else
     {
    console.log("Not Eligible");
}


Task 8 — Online Food Order Bill
Concept:
function
parameters
arithmetic operators
Requirement:
Calculate:
food price
GST
delivery charge
discount
Final Output:
Total Bill : ₹450

function totalBill(food, gst, delivery, discount) 
{
    let total = food + gst + delivery - discount;
    console.log("Total Bill :Rs" + total);
}

totalBill(400, 40, 30, 20);


Task 9 — Reverse Word Without reverse()
Concept:
loop
string
Input:
javascript
Output:
tpircsavaj

let word = "javascript";
let result = "";

for (let i = word.length - 1; i >= 0; i--)
     {
    result = result + word(i);
}

console.log(result);


Task 10 — Mini Instagram Like System
Concept:
variable
function
ternary operator
Requirement:
When user clicks like:
Liked ❤️
Else:
Like 🤍
Also maintain total likes count.

let like = true;
let totalLikes = 100;

function postLike()
 {
    like ? console.log("Liked ❤️") : console.log("Like 🤍");

    if (like) 
        {
        totalLikes++;
    }

    console.log(totalLikes);
}

postLike();

