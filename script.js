/*console.log("hello world")
alert("goodmorning")
document.write("hello boyy")*/

const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myName="konna arsha"
console.log(myName)

let proffesion="teacher"
proffesion="police"
console.log(proffesion)

var myName="konna"
console.log(myName)

// let proffesion
// cant redeclare
console.log(100*4)  
console.log(2**5)
let a=2
a+=3
console.log(a) 

let flag1=true
let flag2=false
console.log(flag1 || flag2)
console.log(flag1 && flag2)
console.log(!flag1)
console.log(flag1==flag2)
//== is value comparator
let c=10
let d="10"
console.log(c===d)
//=== is value and type comparator
console.log((flag1!=flag2)||(2==3))
let x=30
let y=20
if(x<y){
    console.log(`${x}arsha konna${y}`)//${}for printing value in console
}
else{
    console.log(y)
}

let time=new Date().getHours()
console.log(time)
if(time<12){
    console.log("morning")
}
else if(time>=19){
    console.log("night")

}
else if(time>=16){
    console.log("evening")
}
else if(time>=12){
    console.log("afternoon")
}

//for loop
let sum=0
for(let i=0;i<=10;i+=2){
    sum+=i
}
console.log(sum)


let student={
    name:"dhanshyam",
    age:22,
    hobby:"sleeping"

}
console.log(student)
console.log(student.name)

//array
let number=[1,2,3,4,5]
console.log(number)
console.log(number.length)
console.log(number[2])
for(let i=0;i<number.length;i++){
    console.log(number[i])
}  
//functions
 function sum1(n){
    let sum=0
for(let i=0;i<=n;i+=2){
    sum+=i
}
//console.log(sum)
return sum
 }
 sum1(10)
 const ab=sum1(10)
console.log(ab)

function vote(age){
    if(age>18){
        return "true"
    }
    else{
        return "false"
    }
}
console.log(vote(20))

//array of objects
const employees =[
    {name:"dhanshyam",age:20},
    {name:"arsha konna",age:21},
    {name:"aashirvad",age:22}
]
//foreach

const display=(val)=>{
    console.log(val.name)
}
employees.forEach(display)
let numbers=[10,20,30,40,50]
numbers.forEach(display1)
function display1(val){
    console.log(val+5)
}

//arrow fun
const add=(a,b)=>a+b

console.log(add(5,10))
/*let sum=0
for(let i=0;i<=10;i+=2){
    sum+=i
}
console.log(sum)*/


const even=(n)=>{
    let sum=0
for(let i=0;i<=n;i+=2){
    sum+=i
}
return sum

}
const hi=(even(15))
console.log(hi) 
let abc=document.getElementById("demo")
abc.innerText="hello" 
let b=document.getElementsByClassName("hii")
abc.innerText=b[0].innerHTML

const output=document.querySelector("#aashi")
output.textContent="poyilel"

function displaydate(){
    document.getElementById("demo").innerHTML=Date()
}