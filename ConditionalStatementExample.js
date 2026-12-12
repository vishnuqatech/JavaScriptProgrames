// conditional statement 
// if conditional
// if else
// ladder if else statement
//nested if esle statement
// switch

//1. If Conditional
let age=21;
if(age>=18){
console.log("eligible for vote ");
}
console.log("programs is ended ");

//2.If esle conditional

let mark=75;
if(mark>=80){
console.log("eligible for exam ");
}else{
console.log(" not eligible for exam ");
}

// ladder if -else statement

let marks=75;
if (marks >=90){
console.log("student is pass  with grade A");
} else if (marks>=80){
console.log("student is pass  with grade B");
} else if (marks>=70){
console.log("student is pass  with grade C");
} else if ( marks>=60){
console.log("student is pass  with grade D");
} else {
console.log ("student is falled");
}

// nested if esle
console.log("Nested if esle ");
let ages=25;
let  haspassword=true;

if(ages >=18){
	if(haspassword){
		console.log("Eligible to vote - valid candidate");
	} else {
		console.log ("Invalid candidate for voting");
	}
}
else{
		console.log ("Not eligible to vote ");
	}
	
//
console.log("Nested if conditional statement");

let  UserName="vishnu";
let  PassWord="123456";

if(UserName=="vishnu"){
	if(PassWord=="123456"){
		console.log("loggin succesully ");
	} else{
		console.log("loggin unsuccesully unvalid PassWord ");
	}
	
}else {
		console.log("unvalid or worng username ");
	}

// 

console.log("switch statement =");
let day =1;
switch(day){
	case 1 :
	console.log("saturday");
	break;
	
	case 2:
	console.log("sunday");
   break;
   
   case 3:
   console.log("monday");
   break;
   
   case 4:
   console.log("tuesday");
   break;
   
   case 5:
   console.log("wensday");
   break;
  
   case 6:
   console.log("thursday");
   break;

   default:
   console.log("friday");
   
}
   
   
   
   
   
   
   
   
   
