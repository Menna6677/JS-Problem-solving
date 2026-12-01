//! JavaScript Challenges

//? 1. Personalized Greeting

// var userName = window.prompt("Enter Your Name:")
// var userAge = +window.prompt("Enter Your Age:")
// var userYearAge = 2026 - userAge

// console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${userYearAge}`);


//? 2. Currency Converter

// var egpCurrency = +window.prompt("Enter The Amount You Want To Convert: ")
// var USDCurrency = (( 1 / 47.22 ) * egpCurrency).toFixed(2)
// var EURCurrency = (( 1 / 54.35 ) * egpCurrency).toFixed(2)
// var GBPCurrency = (( 1 / 61.95 ) * egpCurrency).toFixed(2)

// console.log(`${egpCurrency} EGP = $${USDCurrency} USD, €${EURCurrency}  EUR, £${GBPCurrency}  GBP`);

//? 3. Even or Odd Checker

// var num = +window.prompt("Enter The Number:")

// if (num % 2 == 0 )
// {
//     console.log(`${num} is an even number`);   
// }
// else
// {
//    console.log(`${num} is an odd number`);  
// }

//? 4. Time of Day Greeting

// var hour = +window.prompt("Enter a number between 0 and 23")

// if (!(hour >= 0 && hour <= 23)) {
//     while (!(hour >= 0 && hour <= 23)) {
//         hour = +window.prompt("Enter a number between 0 and 23")
//     }
// }
// if (hour >= 0 && hour <= 23) {
//     if (hour >= 0 && hour <= 11) {
//         console.log("Good morning!");
//     }
//     else if (hour >= 12 && hour <= 17) {
//         console.log("Good afternoon!");
//     }
//     else if (hour >= 18 && hour <= 23) {
//         console.log("Good evening!");
//     }

// }

//? 5. Average Score Calculator

// var score1 = +window.prompt("Enter Your First Score:")
// var score2 = +window.prompt("Enter Your Second Score:")
// var score3 = +window.prompt("Enter Your Third Score:")
// var scoreSum = score1 + score2 + score3
// var scoreAvg = (scoreSum / 3).toFixed(2)

// if ( scoreAvg >= 50 )
// {
//     console.log(`Average: ${scoreAvg}, Status: Pass`);
// }
// else
// {
//     console.log(`Average: ${scoreAvg}, Status: Fail`);
// }

//? 6. Simple Calculator with If Statement

// var num1 = +window.prompt("Enter Your First Number:")
// var num2 = +window.prompt("Enter Your Second Number:")
// var operator = window.prompt("Enter The Operator:")
// var summation
// var subtraction
// var multiple
// var devision

// if (operator == "+") {
//     summation = num1 + num2
//     console.log(`${num1} + ${num2} = ${summation}`);
// }
// else if (operator == "-") {
//     subtraction = num1 - num2
//     console.log(`${num1} - ${num2} = ${subtraction}`);
// }
// else if (operator == "*") {
//     multiple = num1 * num2
//     console.log(`${num1} * ${num2} = ${multiple}`);
// }
// else if (operator == "/") {
//     if (num2 == 0) {
//         while (num2 == 0) {
//             num2 = +window.prompt("Enter Your Second Number except zero:")
//             if (num2 != 0) {
//                 devision = (num1 / num2).toFixed(2)
//                 console.log(`${num1} / ${num2} = ${devision}`);
//             }
//         }
//     }
//     else if (num2 != 0) {
//         devision = (num1 / num2).toFixed(2)
//         console.log(`${num1} / ${num2} = ${devision}`);
//     }
// }
// else{
//     console.log("The Operation Is Wrong");
// }

//? 6. Simple Calculator with Switch Statement

// var num1 = +window.prompt("Enter Your First Number:")
// var num2 = +window.prompt("Enter Your Second Number:")
// var operator = window.prompt("Enter The Operator:")
// var summation
// var subtraction
// var multiple
// var devision

// switch (operator) {
//     case "+":
//         summation = num1 + num2
//         console.log(`${num1} + ${num2} = ${summation}`);
//         break
//     case "-":
//         subtraction = num1 - num2
//         console.log(`${num1} - ${num2} = ${subtraction}`);
//         break
//     case "*":
//         multiple = num1 * num2
//         console.log(`${num1} * ${num2} = ${multiple}`);
//         break
//     case "/":
        //& Best Practise
        // if (num2 == 0) {
        //     while (num2 == 0) {
        //         num2 = +window.prompt("Enter Your Second Number except zero:")
        //         if (num2 != 0) {
        //             devision = (num1 / num2).toFixed(2)
        //             console.log(`${num1} / ${num2} = ${devision}`);
        //         }
        //     }
        // }
        // else if (num2 != 0) {
        //     devision = (num1 / num2).toFixed(2)
        //     console.log(`${num1} / ${num2} = ${devision}`);
        // }
        // break
        //& with Switch another Solution
//         switch (true) {
//             case num2 != 0:
//                 devision = (num1 / num2).toFixed(2)
//                 console.log(`${num1} / ${num2} = ${devision}`);
//                 break
//             case num2 == 0:
//                 while (num2 == 0) {
//                     num2 = +window.prompt("Enter Your Second Number except zero:")
//                     if (num2 != 0) {
//                         devision = (num1 / num2).toFixed(2)
//                         console.log(`${num1} / ${num2} = ${devision}`);
//                     }
//                 }
//                 break
//         }
//         break
//     default:
//         console.log("The Operation Is Wrong:");
// }

//? 7. Multiplication Table

// var num = +window.prompt("Enter The Number:")
// var multiply

// for ( var i = 1 ; i <= 10 ; i++ )
// {
//     multiply = num * i
//     console.log(`${num} x ${i} = ${multiply}`);
// }

//? 8. Even Numbers Printer

// for (var i = 2; i <= 10; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }

//? 9. Factorial Calculator

// var fact = 1

// for ( var i = 5 ; i >=1 ; i-- )
// {
//     fact *= i
// }
// console.log(fact);

//? 10. Smallest Integer Finder

// var num = 0
// while ( !(num * num >50) )
// {
//     num++
// }
// console.log(num);

//? 11. Value Swapper

// var num1 = +window.prompt("Enter The First Number:")
// var num2 = +window.prompt("Enter The Second Number:")

// num1 = num1 + num2
// num2 = num1 - num2
// num1 = num1 - num2

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

//? 12. Movie Access Checker

// var userAge = +window.prompt("Enter Your Age:")
// var hasTicket = window.prompt("Has a Ticket? Yes / No:").trim().toLocaleLowerCase()

// if ( userAge >= 18 || hasTicket == "yes" )
// {
//     console.log( "Access granted: true");
// }
// else
// {
//     console.log( "Access granted: false");
// }

//? 13. Largest Number Finder

// var num1 = +window.prompt("Enter The First Number:")
// var num2 = +window.prompt("Enter The Second Number:")
// var num3 = +window.prompt("Enter The Third Number:")

//& Without Nested If

// if ( num1 >= num2 && num1 >= num3 )
// {
//     console.log(`Largest number is: ${num1}`);
// }
// else if ( num2 >= num1 && num2 >= num3 )
// {
//     console.log(`Largest number is: ${num2}`);
// }
// else if ( num3 >= num1 && num3 >= num2 )
// {
//     console.log(`Largest number is: ${num3}`);
// }

//& With Nested If

// if ( num1 >= num2 )
// {
//     if ( num1 >= num3 )
//     {
//        console.log(`Largest number is: ${num1}`); 
//     }
//     else
//     {
//         console.log(`Largest number is: ${num3}`); 
//     }
// }
// else
// {
//     if ( num2 >= num3 )
//     {
//        console.log(`Largest number is: ${num2}`); 
//     }
//     else
//     {
//         console.log(`Largest number is: ${num3}`); 
//     }
// }

//? 14. Salary Calculator

// var hours = +window.prompt("Enter Hours Worked:")
// var rate = +window.prompt("Enter The Rate:")
// var regular
// var overTime
// var salary

// if ( hours > 40 )
// {
//     regular = 40 * rate
//     overTime = ( hours - 40 ) * (rate * 1.5)
//     salary = regular + overTime
//     console.log(`Regular: $${regular}, Overtime: $${overTime}, Total: $${salary}`);
// }
// else if ( hours <= 40 )
// {
//     overTime = 0
//     salary = hours * rate
//     regular = salary
//     console.log(`Regular: $${regular}, Overtime: $${overTime}, Total: $${salary}`);
// }

//? 15. BMI Calculator

// var weight = +window.prompt("Enter Your Weight:")
// var height = +window.prompt("Enter Your Height:")
// var BMI = (weight / ( height * height )).toFixed(2)

// if ( BMI < 18.5 )
// {
//         console.log(`BMI: ${BMI} - Under weight`);
// }
// else if( BMI <= 24.9)
// {
//         console.log(`BMI: ${BMI} - Normal weight`);
// }
// else if( BMI <= 29.9 )
// {
//         console.log(`BMI: ${BMI} - Over weight`);
// }
// else if( BMI >= 30 )
// {
//         console.log(`BMI: ${BMI} - Obese`);
// }

//? 16. Shopping Cart Total

// var amount = +window.prompt("Enter The Amount:")
// var tax = amount * (10 / 100)
// var discount = 0
// var final

// if ( amount > 100 )
// {
//         discount = amount * ( 5 / 100 )
//         final = (amount + tax) - discount
//         console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);
// }
// else if ( amount <= 100 )
// {
//         final = amount + tax
//         console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);
// }

//? 17. ATM Simulator

// var operation = +window.prompt(`Enter The Number Of The Operation
//         1-Balance
//         2-Withdraw
//         3-Deposit`)
// var amount
// var currentBalance
// var balance
// var withdraw
// var deposit

//& With If Statement

// if (operation == 1) {
// currentBalance = +window.prompt("Enter Your Current Balance:")
// balance = currentBalance
// console.log(`Your balance is: $${balance}`);
// }
// else if (operation == 2 || operation == 3) {
//     amount = +window.prompt("Enter The Amount:")
//     currentBalance = +window.prompt("Enter Your Current Balance:")
// if (operation == 2) {
//     if (amount <= currentBalance) {
//         withdraw = currentBalance - amount
//         console.log(`Withdrew $${amount}. New balance: $${withdraw}`);
//     }
//     else if (amount > currentBalance) {
//         while (amount > currentBalance) {
//             amount = +window.prompt("Enter a Smaller Amount:")
//         }
//         withdraw = currentBalance - amount
//         console.log(`Withdrew $${amount}. New balance: $${withdraw}`);
//     }
// }
//     else if (operation == 3) {
//         deposit = currentBalance + amount
//         console.log(`Deposited $${amount}. New balance: $${deposit}`);
//     }
// }

//& With Switch Statement

// switch (operation) {
//     case 1:
//         currentBalance = +window.prompt("Enter Your Current Balance:")
//         balance = currentBalance
//         console.log(`Your balance is: $${balance}`);
//         break
//     case 2:
//         amount = +window.prompt("Enter The Amount:")
//         currentBalance = +window.prompt("Enter Your Current Balance:")
//         if (amount <= currentBalance) {
//             withdraw = currentBalance - amount
//             console.log(`Withdrew $${amount}. New balance: $${withdraw}`);
//         }
//         else if (amount > currentBalance) {
//             while (amount > currentBalance) {
//                 amount = +window.prompt("Enter a Smaller Amount:")
//             }
//             withdraw = currentBalance - amount
//             console.log(`Withdrew $${amount}. New balance: $${withdraw}`);
//         }
//         break
//     case 3:
//         amount = +window.prompt("Enter The Amount:")
//         currentBalance = +window.prompt("Enter Your Current Balance:")
//         deposit = currentBalance + amount
//         console.log(`Deposited $${amount}. New balance: $${deposit}`);
//         break
//     default:
//         console.log("Enter The Correct Operation, Please");
// }

//? 18. FizzBuzz

// for ( var i = 1 ; i<=100 ; i++ )
// {
//         if ( i % 3 ==0 && i % 5 == 0 )
//         {
//                 console.log("FizzBuzz");
//         }
//         else if ( i % 3 ==0 )
//         {
//                 console.log("Fizz");
//         }
//         else if ( i % 5 ==0 )
//         {
//                 console.log("Buzz");
//         }
//         else
//         {
//                 console.log(i);
//         }
// }

//? 19. Star Pattern Printer

//& One For Loop

// var rows = +window.prompt("Enter The Number Of The Row:")
// var shape = ""

// for ( var i = 1 ; i <= rows ; i++ )
// {
//         shape += "*"
//         console.log(shape);
// }
//& Nested For Loop

// var rows = +window.prompt("Enter The Number Of The Row:")
// var shape

// for ( var i = 1 ; i <= rows ; i++ )
// {
//     shape = ""
//     for ( var j = 1 ; j <= i ; j++ )
//     {
//         shape += "*"
//     }
//     console.log(shape);
// }

//? 20. Sum of Digits

// var num = window.prompt("Enter The Number:")
// var sum = 0

// for ( var i = 0 ; i < num.length ; i++ )
// {
//         sum += +num[i]
// }
// console.log(`Sum of digits: ${sum}`);








