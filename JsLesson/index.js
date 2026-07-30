import { adddidv } from "./impexo.js";

console.log(adddidv(50,10,10));


//Dom(document object model)-> the browser turns your html into a tree of objects that
//that your js can talk to, each html element turns to an
//object your js can access

//selectin elements
// const greeting = document.getElementById("g")
// console.log(greeting)

//get by class
// const greet = document.getElementsByClassName("greet")
// console.log(greet)

//GET BY TAGNAME
// const heading = document.getElementsByTagName("h4")
// console.log(heading)
// let time = 2

// const greeting = document.querySelector("h1")

// greeting.textContent = "Good Afternoon"
// console.log(greeting.textContent)

// if(time < 12){
//     greeting.textContent = "Good morning"
// }

// else if(time >= 12 && time < 17){
//     greeting.textContent = "Good Afternoon"
// }
// else if (time > 17){
//     greeting.textContent = "Good evening"
// }

// const message = document.querySelector("p")
// // console.log(message.textContent)

// // console.log(message.innerHTML)

//  let mc = 1000;

// if (mc >0){
//     message.innerHTML = `you have <strong>${mc}</strong> messages`
// }
// else{
//     message.textContent = "you have zero messaes"
// }

// if(mc === 1){
//     message.textContent =" you have 1 message"
// }
// else if(mc === 2){
//     message.textContent = "you have 2 messages"
// }
// else if(mc === 3){
//     message.textContent = "you have 3 messages"
// }
// else if(mc === 4){
//     message.textContent = "you have 4 messages"
// }
// else if(mc === 5){
//       message.textContent = "you have 5 messages"
// }else if(mc > 5){
//       message.textContent = "you have 5+ messages"
// }

//

//attrributes are extra info on html tags

// //getattributes
// //setattributes
// const img = document.querySelector("img")
// //SETTING ATTRIBUTES
// img.setAttribute("src","/plane.png")
// img.setAttribute("alt","new imagE")
// console.log(img.getAttribute("src"))
// console.log(img.getAttribute("alt"))
// console.log(img.getAttribute("style"))

// const link = document.querySelector("a")
// link.setAttribute("href","https://www.facebook.com")

// console.log(link.getAttribute("href"))
// // img.getAttribute("src")
// //GETTING

// const refer = document.querySelector(".refer")
// refer.classList.add("us")
// refer.classList.remove("refer")
// console.log(refer.classList)

// //Creating our own elemets
// // const greeting = document.querySelector(".greet")
// // // const welcome = document.createElement("h2")
// // const list =  document.createElement("ol")
// // welcome.textContent = "welcome back"
// // list.innerHTML ="<li>Bags</li> <li>shoes</li> <li>Watch</li>"

// greeting.append(welcome,list)
// console.log(greeting)

// document.body.style.backgroundColor = "black"
// document.body.style.color = "white"

// greeting.style.backgroundColor = "red"
// greeting.style.display ="flex"

// greeting.style.fontSize = "10px"

// const isloggedin = false;
// const dashboard = document.querySelector(".dashboard")

// if(isloggedin){
//     const welcome = document.createElement("h2")
//     const msg = document.createElement("p")
//     welcome.textContent ="welcome user"
//     msg.textContent="weve been expecting YOU"
//     dashboard.append(welcome,msg)
// }
// else if(!isloggedin){
//     const msg = document.createElement("p")
//     msg.textContent ="please log-IN"
//     dashboard.append(msg)

// }

// const user = "john"

// console.log(user)

//create a div with class/id "dashboard" , create an islogged boolean,
//if islogged is true create an two element (welcome(h2),msg(p))
//let welcome say "welcome user" msg say "weve been expecting you"
//append it to the dashboard
//if isloggedin is false
//let welcome say(please log in(p))

//event listener
//an event is something that happens in the browser
//an event listener listens for an event

//click
//eg 1
// const print = document.querySelector("#print")

// print.addEventListener("click" ,  function(event){
//     console.log("good morning")
//     console.log(event.target)
// })

//Eg2

// const change = document.querySelector("#change")
// const heading = document.querySelector(".header")

// change.addEventListener("click",function(){
//     if(heading.textContent === "Good morning"){
//         heading.textContent = "Good afternoon"
//     }
//     else if (heading.textContent === "Good afternoon"){
//         heading.textContent = "Good morning"
//     }

// })

//Eg 3

// const val1 = document.querySelector('#val1')
// const val2 = document.querySelector("#val2")
// const add = document.querySelector(".add")
// const result = document.querySelector("#result")

// val1.textContent = 50;
// val2.textContent = 10;

// add.addEventListener("click",function(){
//    const x = Number(val1.textContent) + Number(val2.textContent);
//    result.textContent = x;
//    console.log(x);
// })

//Input event
//when a user enters a character inside the input

// const user = document.querySelector("#name")
// const preview = document.querySelector("#preview")

// user.addEventListener("input",function(e){
//      console.log(e.target.value)
//      preview.textContent = e.target.value

// })

//submit event
//when a user submits a form

// const form = document.querySelector("#form");
// const value = document.querySelector("#username").value
// console.log(value)

// form.addEventListener("submit",function(e){
//     e.preventDefault()

//     const value = document.querySelector("#username").value
//     const msg = document.querySelector("#msg")
//     if(value === ""){
//         msg.textContent = `please enter a name `
//         msg.style.color ="red"

//     }
//     else {
//         msg.textContent = `welcome ${value} `
//         msg.style.color = "green"
//     }

//keydown
//when the user presses a key

// const user = document.querySelector("#name")
// const preview = document.querySelector("#preview")

// user.addEventListener("keydown",function(e){

//     if(e.key === "Enter"){
//         preview.textContent = e.target.value
//     }
//     else if(e.key === "Escape"){
//         e.target.value = "";
//     }
//     else if(e.key === " "){
//         document.body.style.backgroundColor ="black"
//     }

// })

// user.addEventListener("input",function(e){
//     preview.textContent = e.target.value
// })

// //mouseover
// //when your mouse is on that element

// const hover = document.querySelector("#hover")

// hover.addEventListener("mouseover",function(){

//      hover.style.fontSize = "60px";
//     hover.style.color = "red";

// })

// hover.addEventListener("mouseout",function(){

//     hover.style.fontSize = "100px";
//     hover.style.color = "";

// })

//create a form with name input and message input
//create a preview
//if its empty

//The event object:
//The browser automatically passes an object into your function that carries info about what happened:

//keydown
// const input = document.querySelector("#name")
// const preview = document.querySelector("#preview")

// input.addEventListener("keydown", function(e){
//     const username = e.target.value

//     if(e.key === "Enter"){
//       preview.textContent = username
//     }
//     if(e.key === "Escape"){
//         e.target.value = ""
//     }

// })
// const input = document.querySelector("#name")
// const form = document.querySelector("#form")
// const preview = document.querySelector("#preview")

//  window.alert("hello world")
// window.alert("new class")

// console.log("James")
// console.log(34)

//  document.body.style.backgroundColor = "blue"

//  let num;//variable declaration

//  num = 20; // initilization

//  let a;
//  a = 24;
//  a = 33;
//  a =44

// const a =  "hello world 33"
//  console.log(a)

// // //  num++
// // //primitive
// let country = "Nigeria,ghana, 22"
//  let somesonesAge  = 2;
// let isuserloggedin = true;

// console.log(country)

// //reference

//arrays
// let cars =["toyota","camry","honda",12]

// console.log(cars[0])

// console.log(cars)

// let products = ["wristwatch","t-shirt","slippers","pencil"]
// console.log(products[1])

// let wristwatch = {
//     color:"white",
//     size: 12,
//     brand: "rolex"

// }

// console.log(wristwatch.size)

// document.body.innerHTML = products

// // let x;
// // x = "";

//DATA TYPES
//primitive  //reference
//1 value     //multiple values
//number(integer,float),string
//BOOLEAN

//operations
//Arithemetic operations
//+,-,\,*,%
//comparison operations
// <,>, ==, ===

//assinment operator
//=

// let a = 12;
// let b = 2;

// let variablename;
// variablename = "pine"
// console.log(variablename)

// // let e = "apple"

// // let c = d + e;

// let c = (a !== b)

//Arithemetic
// +, -, *

// let a = 4;
// let b = 2;

//  let c = a ** b

// // console.log(c)

// //comparison
// // <, >, ==, ===

// // let a = 10;
// // let b = 2

// // let age = 33;
// // console.log(age)
// // let c = a > b;
// // console.log(c)

// let country = "Nigeria"
// console.log(country)

// //functions
// function fname (person) {
//     console.log("how are you" + " " +person)
// }

// fname("john")
// fname("ben")

// function AddTwoNumber (a,b){ //parameter
//     console.log(a + b)
// }

// AddTwoNumber(10,10) //argument
// AddTwoNumber(20,10)

// function Area (r) {
//     const pi = 3.14
//     let area = pi * (r**2)
//     console.log(area)
// }

// Area(10)

// function greeting(person) {
//     const greet = "good morning"
//     let full = greet + " "+ person
//     console.log(full)
// }

// function chairprice (chairs){
//     const price = 15
//     console.log(price * chairs)

// }

// chairprice(10)

// //C = 2PIR

// // function Getremainder (a,b){
// //     console.log(a % b)
// // }

// // sayHello("john") //argument
// // sayHello("benjamin")

// // Getremainder(20,10)

// // Area(5)

// greeting("james")
// greeting("taiwo")

// console.log( AddTwoNumber(1,1))
// // AddTwoNumber(10,20);
// // AddTwoNumber(33,30)

// console.log(c)
// let a = 6;
// let b = 1;

// let loggedin = false;

//admin //user //operator //dev

//conditional statements
// if(loggedin){
// //    let c = a + b;
//    console.log("welcome user")
// }
//  else{
//     console.log("create an account")
// }
// let userrole = "super_admin"
// if( userrole === "admin"){
//     console.log("This is the admin page");

// }
// else if( userrole === "user"){
//     console.log("This is user page");
// }
// else if(userrole === "operator"){
//     console.log("This is the operator page")
// }
// else if(userrole === "dev"){
//     console.log("this is the dev page")
// }
// else {
//     console.log("wrong role & role doesnt exist")
// }

//function to get if a user is an adult, teenager,
//  or toddler

// or and and , &&-> and operator, ||-> or operator
// function Agedecider(age){
//    if (age < 5){
//     console.log("You are a toddler ")
//    }
//    if(age < 13 && age > 5){
//     console.log('you are a child')
//    }

//    else if(age >= 13 || age < 50) {
//     console.log("you are a teenager")
//    }
//    else if(age > 50) {
//     console.log("you are an adult")
//    }

// }

// let d = 12;
// if (d > 10 || d === 10 ) {
//     console.log("its greater")
// }
// else {
//     console.log("its not")
// }

//toddler = 0-6  -> age > 0 , age <= 7
//child = 7-12    -> age > 7  age <= 12
//teen = 13-19    -> age >12 , age <= 19
//adult = 19+     -> age > 19

//grade calculator
//A = 70-100
//B = 60 -69
//C = 59 -50
//d = less than 50

// function Agedecider(age){
//     //child
// if(age > 6 && age <= 12){
//   console.log("this is a child")
// }
// //toddler
// else if(age >= 0 && age < 7){
//     console.log("this is a toddler")

// }

// else if(age > 12 && age <= 19){
//      console.log("this is a teenager")
// }
// else if(age>19){
//     console.log("this is an adult")
// }

// }

// Agedecider(25)

// let day = "thursday"

// switch (day) {
//     case "monday":
//         console.log("start of the week")
//         break;
//     case "tuesday":
//         console.log("second day of the week")
//         break;
//     case "wednesday":
//        console.log("third day of the week")
//        break;
//     case "thursday":
//         console.log("Almost weeked!")
//         break;
//     default:
//         break;
// }

// let grade = "D"

// switch (grade) {
//     case "A":
//     case "B":
//         console.log("Good Job")
//         break;
//     case "C":
//         console.log("you tried your best")
//         break;
//     case "D":
//     case "F":
//         console.log("Thats too bad")
//         break;
//     default:
//         break;
// }

//Loopss ->
// while
//for loop
//do while loop
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("4")
// console.log("5")
// console.log("6")
// console.log("7")
// console.log("8")
// console.log("9")
// console.log("10")

// let sum = 0;
// let i = 1;

//1,
// 2,
// 3,
// 4,
// 5

// while (i < 10) /*first*/{

//     sum = sum + i

//     /*third*/
//    console.log(sum)
//    i++;

// }

//prompt
// let x;
// x = prompt("enter a number")
// window.alert(x)

// console.log(x)

// let guess = 0;

// const secret = Math.floor(Math.random() * 10)
// while(guess !== secret){
//     guess = Number(prompt("Guess a number btw 1-10"))

//     if(guess < secret){
//         console.log("too low")
//     }
//     else if(guess > secret){
//         console.log("too high")
//     }

// }
// console.log("congrats")

//ATM MACHINE

// let balance = 1000;
// let withdrawal;

// while (balance > 0) {
//     let withdrawal = Number(prompt("Enter an amount to withdraw"))
//     if(withdrawal<= balance){
//         balance = balance - withdrawal;
//         console.log("your new balance is " + balance)
//     }else if(withdrawal > balance){
//         console.log("insufficient funds")
//     }

// }
// console.log("please fund your account")
// let age;
// do {
//  age = Number(prompt("Enter a valid age:"))

// }
// while ( age < 0);

//create a password system that
//compares two password

// while(enteredpassword !== password){
//     enteredpassword = prompt("enter your password")

//         console.log("wron password")

// }
// console.log("password correct")
// // do{
// //     enteredpassword = prompt("enter your password")
// //     if(enteredpassword !== password){
// //        console.log("wrong password")
// //     }

// }while(enteredpassword !== password)

// const password = "abc123"
// let enteredpassword;

//  for(let i = 0/*first*/; i<=3; i++/*third*/) {
//     enteredpassword = prompt("enter your password:")
//     if(enteredpassword !== password){
//         console.log("wrong password")
//     }
//     else if(enteredpassword === password){
//         console.log("access granted")
//         break;

//     }
//  }

//  if(enteredpassword !== password){
//     console.log("attempt exhausted")
//  }else {
//     console.log("welcome")
//  }

//. print every even number from 1-20
//. print the first number from 1-20 thats divisble by 4 & 6

//  for(i=1;i<=20;i++){
//     if(i%4 === 0 && i%6 === 0){
//         console.log(i)
//         break;
//     }
//  }

//  for(i=4;i<=20;i++){
//     let isprime = true;

//     for(let j=2;j<i;j++){
//         if(i%j === 0){
//             isprime = false;
//             break;
//         }
//     }
//     if(isprime){
//         console.log(i)
//         break;
//     }
//  }

//break
// let y = 1;
// while(y < 5){
//     console.log(y)
//    if(y === 3){
//     break;
//    }
//     y++
// }

// let balance = 1000;
// let withdrawal;

// while (balance > 0){
//     let withdrawal = Number(prompt("Enter an amount to withdraw"))
//     if(withdrawal <= balance){
//         balance = balance - withdrawal;
//         console.log("your new balance is " + balance)
//     }else if(withdrawal > balance){
//         console.log("INSUFFICIENT FUNDS")
//     }
// }
// console.log("please fund your account")

//  console.log(sum)

// console.log(i)

//count from 0 to 10

// const nums = [4, 8, 2, 7, 6];
// const updatednums = [];

// for (let index = 0; index < nums.length; index++) {
//     const element = nums[index] ** 2;

//     updatednums.push(element)

// }

// console.log(updatednums);

const students = [
	{
		name: "Ade",
		grade: "Grade 11",
		score: 69,
	},
	{
		name: "David",
		grade: "Grade 7",
		score: 92,
	},
	{
		name: "Cecil",
		grade: "Grade 12",
		score: 99,
	},
	{
		name: "Bala",
		grade: "Grade 9",
		score: 45,
	},
	{
		name: "Oyin",
		grade: "Grade 12",
		score: 100,
	},
];

const astudents = students.filter((a) => a.score >= 80);

console.log(astudents);

const david = students.find((a) => a.name === "David");

console.log(david);

// function add(y) {
//     return y + 5
// }
// const bonus = students[4][2].map(y => y +5)

// console.log(bonus);
// const bonus = []
// for (let index = 0; index < students.length; index++) {
//     const element = students[3].score + 5;

//     bonus.push(element)

// }

// console.log(bonus);

// const bonus = students.map(student => {
//     return{
//         name: student.name,
//         grade: student.grade,
//         score: student.score + 5
//     }
// })

// console.log(bonus);

const books =[
    {
        Author:"russel brunson",
        book:"traffic secrets",
        price:6000
    },
     {
        Author:"alex hormozi",
        book:"100m offers",
        price:4000
    },
     {
        Author:"matthew ben",
        book:"A book",
        price:12000
    },
       {
        Author:"james clear",
        book:"Atomic habits",
        price:11000
    },
     {
        Author:"james clear",
        book:"discipline",
        price:11000
    },
     {
        Author:"russel brunson",
        book:"doxtcom secrets",
        price:6000
    },
    {
        Author:"alex hormozi",
        book:"100m leads",
        price:6000
    },
]

const searchDiv = document.querySelector("input")
const showResults = document.querySelector(".search_results")

searchDiv.addEventListener("input", function(val){
    showResults.innerHTML = ""

    books.forEach(book => {

        if(book.book.includes(val.target.value) || book.Author.includes(val.target.value)){

    showResults.innerHTML += `
    <p>name: ${book.Author}</p>
    <p>book: ${book.book}</p>
    <p>price: ${book.price}</p>

    `

    }

    })
})

//

// async function toDos() {
// 	const serRes = await fetch("https://jsonplaceholder.typicode.com/todos");
// 	const jsData = await serRes.json();
// 	console.log(jsData);
// }

// async function addTodo() {
// 	const apiRes = await fetch("https://jsonplaceholder.typicode.com/todos", {
// 		method: "POST",
// 		body: JSON.stringify({userId: 1, id: 1, title: "Wake", completed: false}),
// 		headers: {Type: "app/json"},
// 	});
// 	const data = await apiRes.json();

// 	console.log(data);
// }

// // addTodo();
// toDos();

// function addt(a, b) {
// 	return a + b
// }


const addt = (a, b) => {
	return a + b;
}

console.log(addt(78, 2));


const products = {
	name: "Wristwatch",
	price: 30000,
	brand: "Poedagar"

}

const {name, price, brand} = products

console.log(brand);
