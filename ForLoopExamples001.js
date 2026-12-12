// loop statement

// while loop
// do while loop
//for 
// nested for loop
// for each loop

let i=1;
while(i<=10){
console.log("while loop " + i);
i++;
}


// do while

let j=1;
do{
	console.log("do while loop "+ j);
	j++;
}while(j<=10);


for(let k=1;k<=10;k++){
	console.log("for loop " +k);
}

// for each loop
let numbers=[10,20,30,40,50];
numbers.forEach((num,index)=> {
	console.log("for each loop = " + num+" = "+ index );
});


let skills=["Java","selenium","Python","testng","cucumber","ts","js"];

for(let item of skills){
	console.log(item);
}

for(let items in skills){
		console.log(items);
}
