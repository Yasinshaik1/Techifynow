

//oops concepts---JS

const { Console } = require("console");

//1)Encapsulation
//2)intertance
//3)polymorohism
//4)prototyping

////1)Encapsulation

// class A {

//     M1(stuname,stuplace,stucourse){

//         this.studentName = stuname
//         this.studentplace = stuplace
//         this.studentCourse = stucourse
//     }

//     M2(){
//         console.log(this.studentName,this.studentplace,this.studentCourse)
//     }


// }
// const abc = new A()
// abc.M1("yasin","hyd","playwright")
// abc.M2()

//2)intertance

class A {
    M1(){
        console.log("this is method 1")

    }
    M2(){
        console.log("this is method 2")

    }
    M3(){
        console.log("this is method 3")

    }
}
class B extends A {
    M4(){
        console.log("this is method 4")

    }
    M5(){
        console.log("this is method 5")

    }
    M6(){
        console.log("this is method 6")

    }
}
class C extends B {
    M7(){
        console.log("this is method 7")

    }
    M8(){
        console.log("this is method 8")

    }
    M9(){
        console.log("this is method 9")

    }
}
const obj=new C()
obj.M1()
obj.M5()
obj.M9()