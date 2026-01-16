// STRING METHODS ASSIGNMENT
// Name: ____________
// Roll No: __________

// Q1: First and Last Name
var firstName = prompt("Enter first name");
var lastName = prompt("Enter last name");
var fullName = firstName + " " + lastName;
document.write("Q1: Hello " + fullName + "<br><br>");

// Q2: Favorite mobile model length
var mobile = prompt("Enter your favorite mobile phone model");
var len = mobile.length;
document.write("Q2: Length of string is " + len + "<br><br>");

// Q3: Index of n in Pakistani
var country = "Pakistani";
var indexN = country.indexOf("n");
document.write("Q3: Index of n is " + indexN + "<br><br>");

// Q4: Last index of l in Hello World
var text = "Hello World";
var lastL = text.lastIndexOf("l");
document.write("Q4: Last index of l is " + lastL + "<br><br>");

// Q5: Character at index 3
var char = country.charAt(3);
document.write("Q5: Character at index 3 is " + char + "<br><br>");

// Q6: Using concat method
var fName = prompt("Enter first name again");
var lName = prompt("Enter last name again");
var full = fName.concat(" ", lName);
document.write("Q6: Hello " + full + "<br><br>");

// Q7: Replace Hyder with Islam
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("Q7: " + newCity + "<br><br>");

// Q8: Replace and with &
var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMsg = message.replace("and", "&");
newMsg = newMsg.replace("and", "&");
document.write("Q8: " + newMsg + "<br><br>");

// Q9: Convert string to number
var str = "472";
var num = Number(str);
document.write("Q9:<br>");
document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num + "<br><br>");

// Q10: Convert to capital letters
var input = prompt("Enter any text");
var cap = input.toUpperCase();
document.write("Q10: " + cap + "<br><br>");

// Q11: Title case
var txt = prompt("Enter text for title case");
var first = txt.slice(0,1).toUpperCase();
var rest = txt.slice(1).toLowerCase();
document.write("Q11: " + first + rest + "<br><br>");

// Q12: Remove dot from number
var num1 = 35.36;
var strNum = num1.toString();
var removeDot = strNum.replace(".", "");
document.write("Q12: " + removeDot + "<br><br>");

// Q13: Username validation
var username = prompt("Enter username");
var check = true;

for (var i = 0; i < username.length; i++) {
    var ch = username.charCodeAt(i);
    if (ch == 33 || ch == 44 || ch == 46 || ch == 64) {
        check = false;
    }
}

if (check == false) {
    alert("Please enter valid username");
}

// Q14: Search in array
var items = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = prompt("Enter item to search");
searchItem = searchItem.toLowerCase();
var found = false;

for (var i = 0; i < items.length; i++) {
    if (items[i] == searchItem) {
        found = true;
    }
}

if (found == true) {
    document.write("Q14: Item is available<br><br>");
} else {
    document.write("Q14: Item is not available<br><br>");
}

// Q15: Password validation
var password = prompt("Enter password");
var hasLetter = false;
var hasNumber = false;

if (password.length < 6) {
    alert("Invalid password");
} else if (!isNaN(password[0])) {
    alert("Invalid password");
} else {

    for (var i = 0; i < password.length; i++) {
        var code = password.charCodeAt(i);

        if (code >= 65 && code <= 90 || code >= 97 && code <= 122) {
            hasLetter = true;
        }
        if (code >= 48 && code <= 57) {
            hasNumber = true;
        }
    }

    if (hasLetter == true && hasNumber == true) {
        alert("Valid password");
    } else {
        alert("Invalid password");
    }
}

// Q16: String to array
var university = "University of Karachi";
var arr = university.split("");
document.write("Q16:<br>");
for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}
document.write("<br>");

// Q17: Last character of user input
var userText = prompt("Enter any text");
var lastChar = userText.charAt(userText.length - 1);
document.write("Q17: Last character is " + lastChar);