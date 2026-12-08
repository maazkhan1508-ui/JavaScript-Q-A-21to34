
// Assignment #21-25: STRING METHODS
// Q1
var fName = prompt("Enter your first name:");
var lName = prompt("Enter your last name:");
var fullName = fName + " " + lName;
console.log("Welcome " + fullName);

// Q2
var phone = prompt("Enter your favorite mobile phone model:");
console.log("My favorite phone is: " + phone);
console.log("Length of string: " + phone.length);

// Q3
var word1 = "Pakistani";
console.log("String: " + word1);
console.log("Index of n: " + word1.indexOf("n"));

// Q4
var greet = "Hello World";
console.log("String: " + greet);
console.log("Last index of l: " + greet.lastIndexOf("l"));

// Q5
var word2 = "Pakistani";
console.log("String: " + word2);
console.log("Character at index 3: " + word2.charAt(3));

// Q6
var first = prompt("Enter your first name:");
var last = prompt("Enter your last name:");
var combinedName = first.concat(" ", last);
console.log("Welcome " + combinedName);

// Q7
var cityName = "Hyderabad";
var newCity = cityName.replace("Hyder", "Islam");
console.log("City: " + cityName);
console.log("After replacement: " + newCity);

// Q8
var msg = "Ali and Sami are best friends. They play cricket and football together.";
var updatedMsg = msg.replace(/and/g, "&");
console.log(updatedMsg);

// Q9
var strNum = "472";
var realNum = Number(strNum);
console.log("Value: " + strNum);
console.log("Type: " + typeof strNum);
console.log("Value: " + realNum);
console.log("Type: " + typeof realNum);

// Q10
var textUpper = prompt("Enter any word:");
console.log("User input: " + textUpper);
console.log("Upper case: " + textUpper.toUpperCase());

// Q11
var textTitle = prompt("Enter any word:");
var formattedTitle = textTitle.charAt(0).toUpperCase() + textTitle.slice(1).toLowerCase();
console.log("User input: " + textTitle);
console.log("Title case: " + formattedTitle);

// Q12
var decNum = 35.36;
var dotRemoved = decNum.toString().replace(".", "");
console.log("Number: " + decNum);
console.log("Result: " + dotRemoved);

// Q13
var uName = prompt("Enter your username:");
while (/[ @.,!]/.test(uName)) {
    alert("Please enter a valid username");
    uName = prompt("Enter your username again:");
}
console.log("Username: " + uName);

// Q14
var items = ["cake", "apple pie", "cookie", "chips", "patties"];
var order = prompt("Welcome to ABC Bakery. What do you want to order?");
var lowerOrder = order.toLowerCase();
var foundIndex = -1;

for (var i = 0; i < items.length; i++) {
    if (items[i].toLowerCase() === lowerOrder) {
        foundIndex = i;
        break;
    }
}

if (foundIndex !== -1) {
    console.log(order + " is available at index " + foundIndex + " in our bakery");
} else {
    console.log("We are sorry. " + order + " is not available in our bakery");
}

// Q15
var pass = prompt("Enter your password:");
while (
    pass.length < 6 ||
    !/[a-zA-Z]/.test(pass) ||
    !/[0-9]/.test(pass) ||
    /^[0-9]/.test(pass)
) {
    console.log("Please enter a valid password");
    pass = prompt("Enter a valid password:");
}
console.log("Entered password: " + pass);
console.log("Valid password");

// Q16
var uni = "University of Karachi";
var uniParts = uni.split(" ");
console.log(uniParts);

// Q17
var lastCharInput = prompt("Enter any word:");
var endChar = lastCharInput.charAt(lastCharInput.length - 1);
console.log("User input: " + lastCharInput);
console.log("Last character: " + endChar);

// Q18
var sentence = "The quick brown fox jumps over the lazy dog";
var theCount = (sentence.match(/\bthe\b/gi) || []).length;
console.log("Text: " + sentence);
console.log("Occurrences of the: " + theCount);


// Assignment #26-30: MATH METHODS
// Q1
var posNum = Number(prompt("Enter a positive number:"));
console.log("Number: " + posNum);
console.log("Round off value: " + Math.round(posNum));
console.log("Floor value: " + Math.floor(posNum));
console.log("Ceil value: " + Math.ceil(posNum));

// Q2
var negNum = Number(prompt("Enter a negative floating point number:"));
console.log("Number: " + negNum);
console.log("Round off value: " + Math.round(negNum));
console.log("Floor value: " + Math.floor(negNum));
console.log("Ceil value: " + Math.ceil(negNum));

// Q3
var absInput = Number(prompt("Enter a number:"));
console.log("The absolute value of " + absInput + " is " + Math.abs(absInput));

// Q4
var diceRoll = Math.floor(Math.random() * 6) + 1;
console.log("Random dice value: " + diceRoll);

// Q5
var toss = Math.floor(Math.random() * 2) + 1;
console.log(toss);
if (toss === 1) {
    console.log("Random coin value: Tails");
} else {
    console.log("Random coin value: Heads");
}

// Q6
var randHundred = Math.floor(Math.random() * 100) + 1;
console.log("Random number between 1 and 100: " + randHundred);

// Q7
var userWeight = prompt("Enter your weight in kilograms:");
var cleanWeight = parseFloat(userWeight);
console.log("The weight of user is " + cleanWeight + " kilograms");

// Q8
var secret = Math.floor(Math.random() * 10) + 1;
var guess = Number(prompt("Enter a number between 1 and 10:"));
console.log("Secret number: " + secret);
console.log("Your number: " + guess);
if (guess === secret) {
    console.log("Congratulations! You guessed the correct number.");
} else {
    console.log("Try again!");
}


// Assignment #31-34: DATE METHODS
// Q1
var now = new Date();
console.log("Current Date and Time: " + now);

// Q2
var dateMonth = new Date();
var monthList = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];
console.log("Current month: " + monthList[dateMonth.getMonth()]);

// Q3
var dateDay = new Date();
var dayList = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
console.log("Today is " + dayList[dateDay.getDay()]);

// Q4
var checkFunDay = new Date();
var dayNum = checkFunDay.getDay();
if (dayNum === 0 || dayNum === 6) {
    console.log("It's Fun day");
} else {
    console.log("Today is a working day");
}

// Q5
var dateHalf = new Date();
var dayOfMonth = dateHalf.getDate();
if (dayOfMonth < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}

// Q6
var refTime = new Date();
var msElapsed = refTime.getTime();
var minsElapsed = msElapsed / (1000 * 60);
console.log("Current Date: " + refTime);
console.log("Elapsed milliseconds since January 1, 1970: " + msElapsed);
console.log("Elapsed minutes since January 1, 1970: " + minsElapsed);

// Q7
var timeCheck = new Date();
var currentHour = timeCheck.getHours();
if (currentHour < 12) {
    console.log("It's AM");
} else {
    console.log("It's PM");
}

// Q8
var customLaterDate = new Date(2020, 11, 31);
console.log("Later date: " + customLaterDate);

// Q9
var ramadan2015 = new Date("June 18, 2015");
var todayNow = new Date();
var diffRamadan = todayNow - ramadan2015;
var passedDays = Math.floor(diffRamadan / (1000 * 60 * 60 * 24));
console.log(passedDays + " days have passed since 1st Ramadan, 2015");

// Q10
var ref2015 = new Date();
var start2015 = new Date("January 1, 2015");
var diff2015 = ref2015 - start2015;
var passedSecs = Math.floor(diff2015 / 1000);
console.log("On reference date " + ref2015);
console.log(passedSecs + " seconds had passed since beginning of 2015");

// Q11
var baseDateHour = new Date();
var plusOneHour = new Date(baseDateHour);
plusOneHour.setHours(plusOneHour.getHours() + 1);
console.log("Current date: " + baseDateHour);
console.log("One hour ahead: " + plusOneHour);

// Q12
var baseDateYear = new Date();
var centuryAgo = new Date(baseDateYear);
centuryAgo.setFullYear(centuryAgo.getFullYear() - 100);
console.log("Current date: " + baseDateYear);
console.log("100 years back: " + centuryAgo);

// Q13
var userAge = Number(prompt("Enter your age:"));
var yrNow = new Date().getFullYear();
var bYear = yrNow - userAge;
console.log("Your age is " + userAge);
console.log("Your birth year is " + bYear);

// Q14
var custName = "ABC Customer";
var billMonth = "February";
var unitsUsed = 410;
var ratePerUnit = 16;
var lateFee = 350;
var netPayable = unitsUsed * ratePerUnit;
var grossPayable = netPayable + lateFee;

console.log("K-Electric Bill");
console.log("Customer Name: " + custName);
console.log("Month: " + billMonth);
console.log("Number of units: " + unitsUsed);
console.log("Charges per unit: " + ratePerUnit);
console.log("Net Amount Payable (within Due Date): " + netPayable.toFixed(2));
console.log("Late Payment Surcharge: " + lateFee.toFixed(2));
console.log("Gross Amount Payable (after Due Date): " + grossPayable.toFixed(2));
