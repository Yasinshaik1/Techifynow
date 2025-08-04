



//arrays

//in java syntax
// input = {1,2,3,4,5}

//In Java script syntax is 

// arrayname = [element1 , element2]

arr = []//empty array
arr1 = [1,2,3,4] // homogenious array   all elements are similar data type
arr2 = ["yasin",'ravi',"raju","hemanth"] // homogenious array  all elements are similar data type
arr3 = ["yasin", 13,true,undefined,null] //hetroginous data type

//lenth is the method we can use this to count the element 

arr2.length
console.log(arr2.length)
//sort

arr4 = arr2.sort()
console.log(arr4)
//index
console.log(arr4[2]) //access the element using index

//Concat--- To join to arrays
//-------------------------------------

arr5 = arr2.concat(arr3)
console.log(arr5)

//reverse ---- to reverse the entire array

arr6 = [
  'hemanth', 'raju',
  'ravi',    'yasin',
  'yasin',   13,
  true,      undefined,
  null
]
arr7 = arr6.reverse()

console.log(arr7)

//join-------- To join the allthe string values 
//--------------------------------------

arr8 = [
  'hemanth', 'raju',
  'ravi',    'yasin',
  'yasin']

  str1 =arr8.join("") //convert array to string
  console.log(str1)

  //split---to convert string  to array

str2 = "yasin is a software engineer"
arr9 = str2.split(" ")
console.log(arr9)

//interview question ------they will give one string and they will say to revrse the string 

str = 'yasin is from tirupathi'

revstr = str.split(" ").reverse().join()

console.log(revstr)

//push -- it wiill add the elements end of the array 
//----------------------------------------------------

arr10 = ["eat","sleep"]
arr10.push("wake up")
arr10.push("breakfast")
arr10.unshift('yasin')
console.log(arr10)

//unshift----wiill add the element begining of the array
//----------------------------------------------------------------
arr10 = ["eat","sleep"]
arr10.push("wake up")
arr10.push("breakfast")
arr10.unshift('yasin')
console.log(arr10)

//pop-----will remove the last element
//--------------------------------------

arr11 = [ 'yasin', 'is', 'a', 'software', 'engineer' ]
arr11.pop()
console.log(arr11)

//shift: will remove the first element
//---------------------------------------
arr12 = [ 'yasin', 'is', 'a', 'software', 'engineer' ]
arr12.shift()
console.log(arr12)

//indexof----it will give the index of the particular element 

// arr13 = ["ravi", "yasin", "money", "kiran"]
// x = arr13.indexof("money")
// console.log(x)

//includes---we are looking for one element if that element is availible in the array it print TRUE orelse it print False
//---------------------
arr2 = ["yasin",'ravi',"raju","hemanth"]
console.log(arr2.includes("raju"))

arr2 = ["yasin",'ravi',"raju","hemanth"]
console.log(arr2.map(2))

arr2 = ["yasin",'ravi',"raju","hemanth"]

// arr2.forEach(element => {
//   console.log("loop begain")
//   console.log(element)
//   console.log("loop ends")
  
// });

