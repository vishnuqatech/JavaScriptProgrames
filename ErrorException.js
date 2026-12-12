try{
	console.log(name);
}catch(error){
console.log("referencetype error handled");
}

if(10>5){
	console.log("hello");
}

let age =15;

try{
	if(age<18){
	throw new Error("age msut be greater than 18 then vote");
	}
	console.log(" you can vote");
}catch (error) {
	console.log(error.message);
}finally{
	console.log("finally execute");
}