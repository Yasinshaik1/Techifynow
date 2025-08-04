

class number{
    a= 10
    static b= 20
    m1(){

        console.log("this is method 1")
        this.m3()
        console.log(this.b)
    }
    m2(){

        console.log("this is method 2")
    }
    static m3() {
    

        console.log("this is method 3")
       

    }
    m4(){

        console.log("this is method 4")
        
    }


}

const xyz =new number()
xyz.m4()
number.m3()
xyz.m2()
