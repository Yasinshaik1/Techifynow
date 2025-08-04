

const x = "yasin"


const y= 'raju'

const z = `yasin`
console.log(typeof(z))

//if we want get particular charcter

str = "yasin is a software engineer"
console.log(str[3])
//if we want to know the length of the string 

str = "yasin is a software engineer"
console.log(str.length)

//str2 = "2"//string
str2 =Number("2")//to convert number
console.log(typeof(str2))

str3 = "   yasin   "
console.log(str3.trim())
//console.log(str3.length)
str5= str3.trim()

console.log(str5.length)
//to convert to capital letters
str6="yasin is from skht"
str7= str6.toUpperCase()
console.log(str7)

//to convert to lowe letters
str8="WILL GO GOA"
str9= str8.toLowerCase()
console.log(str9)

//concat

str10 = str6 +  str9
//to convert to capital letters
str6="yasin is from skht"
str7= str6.toUpperCase()
console.log(str10)

//includs
str11 = "yasin is travelling to hyd"
console.log(str11.includes("travelling"))

//template literals

// str12 = `yasin and manoj are friends`
// console.log(str12)
str13 =`raju`
str14 = `mani`
str12 = ` ${str13} and ${str14} are friends`
console.log(str12)

//strings are immutable
//replave
str15 = "yaseen".replace("e","i")
// str16 = st15.replace("e" ,"n")
 console.log(str15)

 //to calculate numbers
 price = (Number("₹13,999".replace("₹","").replace(",","")))
 delivery = 1
 total = price + delivery
 console.log(total)

 //replaceall
 value = "this is a js class".replaceAll("s","y")
 console.log(value)