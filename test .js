/*console.log("Good Morning")
console.log("Alisha Kumari")*/
/*a=75
b=25
c=a-b
console.log(c)
a=3
b=3
c=5
d=a+b-c
console.log(d)
console.log("I am Learning Js") //write in facebook website
 console.log("I am Alisha")*/
  /* let a=5;
  let b=6;
  let c=a+6;
  console.log(c);
  c=b+2;
  console.log(c);
  let i=5;
  console.log(i);
  i=i+5;
  console.log(i)



    let money =1;
  money += 5;
  console.log(money);

  "abc".toUpperCase("abc")*/

  //function
  /*function myFunction(){ //function defination
    console.log("Welcome to my new blog");
    console.log("I am from bihar");
  }
     myFunction();
       myFunction();*/
// let div=document.querySelector("div")
 ////console.log(div)
 //let heading= document.querySelector("h1")
 //console.log(heading)//
/* let h2 =document.querySelector("h2")
 console.dir(h2.innerText)
 h2.innerText= h2.innerText+ "from Apna College Students"*/

/*let div = document.querySelector("div");
console.log(div)
let id= console.getAttribute("id")
console.log(id); */
//program to add
/*let sum =0;
let n =prompt("Enter the value")
n=Number.parseInt(n);
for(let i=0;i<n; i++){
  sum += i+1;
}
console.log("sum of first" +n+"Natural number is"+sum)*/
/*let obj={
  alisha:90,
  mahima:45,
  ritika:23,
  abhi:48

}
for(let a in obj){
  console.log(a)
}*/
/*let a=1;
let b=2;
let c=3;
console.log("Average of a and b is",(a+b)/2)
console.log("Average of b and c is",(b+c)/2)
console.log("Average of aand c  is",(c+a)/2)*/

//Using Function
/*function onePlusAvg(x,y){
  return 1+(x+y)/2
}===

let a=1;
let b=2;
let c=3;
console.log("One plus Average of a and b is",onePlusAvg(a,b))
console.log("One plus Average of a and b is",onePlusAvg(b,c))
console.log("One plus Average of a and b is",onePlusAvg(a,c))*/
/*let marks={
  alisha:20,
  sakshi:40,
  mahima:50,
}
//Problem no. 1
/*for(let i=0; i<Object.keys(marks).length;i++){
  console.log("The marks of" + Object.keys(marks)[i]+ "are" + marks[Object.keys(marks)[i]])
}*/
//Problem no.2
/*for(let i in marks) {
  console.log(i)
  console.log("The marks of " + i + "are" + marks[i])*/




  //important
  /*let cn=4
  let i 
  while (i !=cn) {
     i=prompt("Enter a number from 1 to 4")
  }
  console.log("You have entered a correct number")

problem no.4*/

//String =Collection of Character
//also use single couts
/*let name="Alisha"
console.log(name)
console.log(name.length)
console.log(name[0])
console.log(name[1])
console.log(name[2])
console.log(name[3])
console.log(name[4])
console.log(name[5])
let boy1= "abhi"
let boy2="Abhinash"
let sentance = `${boy2} is a friend of ${boy1}`
console.log(sentance)
//Escape Sequence Characters
let fruit =`Bana\`na`
console.log(fruit.length)*/

/*let name="ALISHA"
console.log(name.toUpperCase())
console.log(name.toLowerCase())
console.log(name.slice(2,4))
console.log(name.slice(2))
//nameReplace*/
/*let name="Alisha" +Abhinash
let newName = name.replace("Alisha","Abhinash")
console.log(newName)*/
/*let name="Alisha" +Abhinash
console.log(name[0])
console.log(name[1])*/


//Arrays methods in JavaScript

//1.convert array into string
/*let num=[1,2,3,4]
let b=num.toString()
console.log(b)

//2.Join Method
let c=num.join("_")
console.log(c)

//3.Pop Method 
num.pop()
console.log(num)

//4.Push
num.push(5)
console.log(num)

//5.Shift Method
num.shift()
console.log(num)

// unshift
num.unshift()
console.log(num)*/

//
/*let num=[1,2,3,4,5]
num.delete
console.log(num)*/


//Contactenate//
//sort method
/*let num=[113,552,13,664,95]
num.sort()
console.log(num)*/

/*let compare=(a,b)=>{
  return b-a
}
let num =[551,22,3,14,5,6,7,8,229]
num.sort(compare)
console.log(num)*/

//Loops in Array
/*let num =[12,13,14,15,16,18]
for(let i=0; i<num.length;i++){
  console.log(num[i])
}*/

//Array from
/*let name="Alisha"
let arr=Array.from("Alisha")
console.log(arr)

//for ...of
for(let i of name)*/

//Map Filter Reduce
//diffrence between map and for each loop
//map me value change ho sakta hai lekin for each me change nhi hota

//Array Map Method
/*let arr=[45,23,21]
let a=arr.map((value,index,array)=>{
  console.log(value,index,array)
  return value+index

})
console.log(a)*/

//Filter Method
/*let arr2 =[45,23,21,0,3,5]
let a2 = arr2.filter((a)=>{
  return a<10
})
console.log(a2)*/

//Reduce Method
/*let arr3=[1,2,3,4,5,2,1]
const reduce_func = (h1,h2) => {
  return h1+h2
}
let newarr3 = arr3.reduce(reduce_func)
console.log(newarr3)*/

//Array



//chapter5
//Practise 1

/*let arr=[1,2,3,4,5]
let a=prompt("Enter a number")
a=Number.parseInt(a)
arr.push(a)
console.log(arr)*/

//Practise Problem 2
/*let arr=[1,2,3,4,5]
let a;
do{
   a=prompt("Enter a number")
a=Number.parseInt(a)
arr.push(a)
console.log(arr)
} while(a!=0);
console.log(arr)*/

//Practise Problem 3
/*let arr=[1,2,3,4,50,45,67,64]
let n=arr.filter((x)=>{
  return x%10 ==0
})
console.log(n)*/


//Factorial of Number
/*let arr=[1,2,3]
let n=arr.reduce((x1,x2) =>{
  return x1+ x2
})
console.log(n)*/

//Excercise 1 //Guess the number
/*let a=[1,2,3,4]
let arr=prompt("Enter the Number")
console.log(a)*/

//console.log(console)



// for loop and while loop almost takes time same