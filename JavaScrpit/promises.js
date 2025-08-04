


// // p = promise.resolve("yasin")

// const { rejects } = require("assert");
// const { error } = require("console");
// const { resolve } = require("path");



 

// // p.then (message => console.log(message))

// // const p = new Promise((resolve,rejects) =>{
// //     let x =42;

// //     if (x===2){
// //         resolve("sucess");
// //     } else{
// //         rejects("fail")
// //     }
// // });
// // p.then((message) => console.log(message))
// // p.catch((message) => console.log(message))
// // .finally(() => console.log("xyz"))

// //insend of weiting like above stmt we can write like this also

// // p.then((message) => console.log(message) , (error) => console.log(error))

// // //example 2

// // p2 = Promise.resolve("yasin");
// // p2.then((message) => console.log(message))

// // p3 = Promise.reject("krishna")
// // p3.catch((message)=> console.log(message))

// //Example 3
// //-----------------

// // function step1 (value){
// //     return new Promise((resolve, reject)  => {
// //         //simulating the call back behavior
// //         resolve(value + 10);

// //     });
// // }
// // step1(5) 
// //     .then(result => {
// //         console.log("Result: "+ result);//if promise is resolved print the result 5

// //     })
// //     .catch(error =>{
// //         console.log("an error occurred"); //if promise rejected,handle error
// //     })


// //example 4
// //----------------------

// function step1(value , error){
//     return new Promise((resolve,rejects)=>{
//         if(error){
//             rejects("something went wrong");

//         }else{
//             resolve (value +10);
//         }
//     }) ;
// }
// function step2(value , error){
//     return new Promise((resolve,rejects)=>{
//         if(error){
//             rejects("something went wrong");

//         }else{
//             resolve (value +10);
//         }
//     }) ;
// }
// function step3(value , error){
//     return new Promise((resolve,rejects)=>{
//         if(error){
//             rejects("something went wrong");

//         }else{
//             resolve (value +10);
//         }
//     }) ;
// }
// //usage
// step1(10,false)
// .then((result1) => step2(result1,false))
// .then((result2) => step3(result2,false))
// .then((result3) => console.log(result3))
// .catch((error) => console.log(error))


const p1 = Promise.resolve("like if you understand callbacks");
//const p2 = Promise.reject("rejected");
const p3 = 100;
 const p4 = new Promise((resolve, rejects) => {
     setTimeout(resolve,500,"subscribe for more updates");
 });
 const p5 = new Promise((resolve, rejects) => {
     setTimeout(resolve,1000,"subscribe for less updates");
 });

//to loop the promise
//Promise.all([p1,p3,p4,p5]).then((value) => console.log (value));
//Promise.race([p4,p5]).then((value) => console.log(value))
//Promise.allSettled([p1,p2,p3,p4,p5]).then((value) => console.log(value))
Promise.any([p5,p4,p3,p1]).then((value) => console.log(value))