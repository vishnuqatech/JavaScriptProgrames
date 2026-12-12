// basic function
function greet(){
console.log("hello vishnu");
}
greet();

// function with parameter 
function greetUser(name){
	console.log("hello "+ name );
}
greetUser("Vishnu");
greetUser("123456");

// Function with multi parameter
function addNumber(a,b){
console.log(a+b);
}
addNumber(10,20);
addNumber(40,30);

// function with return type 
function employee(a,b){
	return a+b;
}
let  result= employee(70,60);
console.log(result);
console.log(employee(50,60));


// function wih if else
	
 function checkAge(age){
	 
	 if(age>=18){
	 return "Eligible ";
	 }else{
	 return  "Not Eligible "
	 }
 }

console.log(checkAge(25));
console.log(checkAge(15));


// function expression

 let greety=function (){
	 console.log("Hello Vishnu kumar ");
 }
 greety();
 
 // arrow Function
 
 let add=(a,b)=>{
	 return a+b;
 };
 console.log(add(500,200));
	 
 let adding=(a,b)=>a+b;
console.log(adding(700,500));
 
 
 // callback
 
 function customer(name){
	 console.log("vishnu "+name);
 }
 
function managerUser(callback){
callback("rathod");
}

managerUser(customer);