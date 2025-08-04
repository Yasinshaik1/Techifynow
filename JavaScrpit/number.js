const { Console } = require("console")


//how to declare a number
var x=10
console.log(typeof(x))
//there is no int ,float,double data types are not there in JS

//to convert  string to number 

str = "23"//string
str1 = Number(str) //number
console.log((str1))

//to convert number to string 

num = 23//number
str2 = String(22) //string
console.log(typeof(str2))

//NaN: NOT A NUMBER
var y = 25 -"raju"
console.log((y))

// //there is a method called isNaN()

// Console.log(isNaN(y))

//any number is above 2^53(9007199254740992) it will come wrong values that time you can use n then it will calculate correctly
num3 = 685423678972773881n
num4 = 4n
total = num3 + num4
console.log(total)

//Big INt
//math function numbers
//max value
max=Math.max(96,34,54,76,54,67,89)
console.log(max)
//min value
min =Math.min(96,34,54,76,54,67,89)
console.log(min)

//Math.round : it will give the max numver
num5 = 4.5//5
//num5=4.1//it will consider 4
console.log(Math.round(num5))

//Math.ceil: if it is min value or max value it will consider max number
//num6 = 3.5//4
num7=4.1//it will consider 4.1 or 4.7 it will give max number
console.log(Math.ceil(num7))

//Math.floor(): if it is min value or max value it will consider max number
num8 = 4.7//4
num9= 4.1//it will consider 4.1 or 4.7 it will give min number
console.log(Math.floor(num9))

//momment :to change the date format in automation
// const moment = require('moment');

// let now = moment().format('LLLL');

// console.log(now)

// // let today = moment().format('date');

// // console.log(today)