//operators
// Arithemetic operators

//1. Addition
let a=10;
let b=20;
let c=a+b;

console.log("Addition =" + c );

//2. substract
let d=40;
let e=30;
let sub=d-e;
console.log("substract ="+ sub );

//3.Multiplication
let f=20;
let g=50;
let multi=f*g;
console.log("multi ="+ multi );

//4.divisible
let i=60;
let j=20;
let div=i/j;
console.log("divisible " + div );

//5.mod
let k=10;
let l=100;
let mod=k%l;
console.log("mod = " + mod );

// relational or comparision operators
let m=10;
let n=20;
console.log(m>n);
console.log(m<n);
console.log(m>=n);
console.log(m<=n);
console.log(m!=n);
console.log(n!=n);


// Asssignment operator 

let age=26;
age+=4;
console.log("increment " + age);

let vote=21;
vote-=3;
console.log("decrement " + vote );

vote*=5;
console.log("multiply "+ vote);

vote /=3;
console.log("divisible " + vote );

vote%=10;
console.log("mod " + vote );


// increment and decrement
let  mark=100;
mark++;
console.log("increment =" +mark );
mark--;
console.log("decrement = "+mark );

let isUser=true;
let isPass=false;

console.log("Logical And Operator  = " + isUser&&isPass);
console.log("Logical OR   Operator = " + isUser||isPass);
console.log("Not Operator = " + !isUser);

//Turnary opeartor 

let p=10;
let q=20;
let result=a>b? "A is a smaller " : "B is a larger ";
console.log("result " +result );
