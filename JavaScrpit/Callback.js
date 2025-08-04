
//settime out is a inbuilt finction

// setTimeout(() => {
    
// }, timeout);

// setTimeout(() => {
//     console.log("yasin")
    
// }, 4000);

//console.log("raju")

function myDisplayer(some){
    console.log(some)
}
//myDisplayer("raju")

// function squqrethesum(num1,num2){
//     console.log(num1*num2)
// }

// squqrethesum(2,4)

// function myDisplayer(some){
//     console.log(some)
// }

function numbytwo(num1){
    console.log(num1/2);
}
numbytwo(1)

function mycalculator(num1, num2,callback){
    let sum = num1 + num2;
    callback(sum);
}
mycalculator(5,5,numbytwo)

