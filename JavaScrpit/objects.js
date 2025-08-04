


// syntax :

// objectname = {
//     property : "propertyvalue",
// }



student = {
    firstname : "yasin",
    lastname : "shaik",
    from : "hyd",


}
//  console.log(typeof(student.firstname))

 //2ways we can access
 //console.log(student.lastname)
 //console.log(student['from'])
//  console.log(student["from"])
//edit the property value

student['lastname'] = "mona"

console.log(student.lastname)

//adding the propeties

student['age'] = 23
console.log(student.age)

//example

car = {
    price: 100
  
}
delivery = {
    charge : 50
}
console.log(car.price + delivery.charge)

// to delete any property or object we can use it 
// delete delivery.charge

// console.log(delivery.charge)

// Loop i want to verify all the menu items are visible 

orangeHRM = {
    firstline : "admin",
    secoundline : "PIM",
    THIRDline : "YASIN"
}
// await page.getbytext("admin").tobevisible()
// await page.getbytext("PIM").tobevisible()
// await page.getbytext("YASIN").tobevisible()
//  for(let item in orangeHRM){

//     console.log ("loop starts")

//     console.log(orangeHRM[item])

//     console.log ("loop ends")
//  }

 