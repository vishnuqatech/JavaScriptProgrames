// nested  if esle statement

let Username="Vishnu";
let Password="pass@123";

if(Username=="Vishnu"){
      if(Password=="pass@123"){
	  console.log("Password loggin successfully");
	  }else{
	  console.log("wrong password");
	  }
}else{
console.log("wrong username");
}

// switch

let day=2;
switch(day){
	case 1:
	console.log("sunday");
	break;
	case 2:
	console.log("monday");
	break;
	case 3:
	console.log("tuesday");
	break;
	default:
	console.log("there is no matching day");

}


//break
for(let i=1;i<=10;i++){
	if(i==5){
		break;
	}
console.log(i);
}


// while
let j=1;
while(j<=10){
	if(j==5){
		j++;
		continue;
	}
console.log(j);
j++;
}

for(let k=1;k<=8;k++){
	if(k==5){
		continue;
	}
	console.log(k);
}

function add(){
	let a=10,b=20;
	return a+b;
}
console.log(add());


// do while
let m=1;
do{
	console.log("do while loop ",m)
m++;
} while(m<=10)


// for each loop
let numbers=[10,20,30,40,50] ;

for(let values of numbers){
	console.log(values);
}
// for each loop
let values=[10,"vishnu",30,40];
values.forEach((value,index)=>{
	console.log(index + " "+value);
});
