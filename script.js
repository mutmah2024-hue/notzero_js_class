// let a = "this is my first javascript lesson at notzero";
// console.log(a);

// let products = ["wristwatch", "t-shirt", "Slippers"];

// console.log(products[2]);

// let var1 = 76;
// let var2 = 21;
// let var3 = 8;

// let total = var1 + var2 + var3;

// let comp = total < 900;

// console.log(total);
// console.log(comp);

// function addTwoNum(num1, num2) {
//   console.log(num1 + num2);
// }

// addTwoNum(50, 46);

// function subTwoNums(num1, num2) {
//   console.log(num1 - num2);
// }

// subTwoNums(78, 34);
// subTwoNums(354, 875);

// function areaCalc(r) {
//   const pi = 3.14;
//   let area = pi * r ** 2;
//   console.log(area);
// }

// function circumCalc(r) {
//   const pi = 3.14;
//   let Circumference = 2 * pi * r;
//   console.log(Circumference);
// }

// circumCalc(12);
// areaCalc(15);

// function gradeChecker(grade) {
//   if (grade >= 70 && grade <= 100) {
//     console.log("Congrats🥳!!! You got an A.");
//   } else if (grade >= 60 && grade < 70) {
//     console.log("You tried😉!!! You got a B.");
//   } else if (grade >= 50 && grade < 60) {
//     console.log("You can do better😕!!! You got a C.");
//   } else if (grade < 50) {
//     console.log("This is a poor result😭!!! You got a D.");
//   }
// }

// gradeChecker(89);
// gradeChecker(65);
// gradeChecker(56);
// gradeChecker(45);

// let grade = "A";

// switch (grade) {
//     case "A":
//         console.log("You got an A");

//         break;
//     case "B":
//         console.log("You got a B");
//         break;

//       case "C":
//         console.log("You got a C");
//         break;

//       case "D":
//         console.log("You got a D");
//         break;

//     default:
//         console.log("invalid result");

//         break;
// }

// let i = 0;

// while (i < 20){
//     i += 2
//     console.log(i);

// }

//Class work
// let total =0;

// let num = 1;

// while (num <= 5) {
//     total = num + total;
//     num++;
// }

// console.log(total);

// let guessVal;

// const secNum = 7;

// while (guessVal !== secNum) {
//   guessVal = Number(prompt("Enter a random number between 1-10"));

//   if (guessVal < secNum) {
//     console.log("Too low");
//   } else if (guessVal > secNum) {
//     console.log("Too high");
//   }
// }

// console.log("congrats");
// }
// for (let step = 0; step <= 5; step++) {
//   // Runs 5 times, with values of step 0 through 4.
//   if ((step = 1)) {
//     console.log("Walking east one step");
//   } else if ((step = 2)) {
//     console.log("Walking east two steps");
//   }
// }

// const password = "AaBb";

// let enterPassword;

// if (enterPassword !== password) {
//   enterPassword = prompt("Enter your password");
//   console.log("Wrong password");
// } else if (enterPassword == password) {
//   console.log("password correct");
// }

// while (enterPassword !== password) {
//   enterPassword = prompt("Enter your password");
//   if (enterPassword !== password) {
//     console.log("incorrect password");
//   }
// }
// console.log("Correct");

// const password = "a1b2c3";
// let entPassword;

// for (let p = 0; p <= 3; p++) {
//   entPassword = prompt("Enter your password");
//   if (entPassword !== password) {
//     console.log("Wrong password");
//   } else if (entPassword === password) {
//     console.log("Password correct");
//     break;
//   }
// }

// if (entPassword !== password) {
//   console.log("Attempt exhausted");
// } else {
//   console.log("welcome");
// }

for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

//print the first prime number from 2-8
 for (let i = 2; i <= 8; i++) {
    let firstPrime = true;

    for (let pn = 2; pn < i; pn++) {
        
        if (i % pn === 0) {
            firstPrime = false
            break;
            
        }}
        if (firstPrime) {
            console.log(i);
            break;
            
        }
    
    
 }

for (let d = 1; d <= 20;  d++) {
   if (d % 4 === 0 && d % 6 === 0) {
    console.log(d);
    
   }
}
