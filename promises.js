let promise =new Promise((resolve,reject)=>{
let success =false;

if(success ){
	resolve("operation successfull");
}else{
	reject("operation failled");
}
});

promise.then((result)=>{
	console.log(result);
}).catch((error)=>{
	console.log(error);
});

let promises =new Promise((resolve,reject)=>{
let success =true;

if(success ){
	resolve("operation successfull");
}else{
	reject("operation failled");
}
});

promises.then((result)=>{
	console.log(result);
}).catch((error)=>{
	console.log(error);
});

let promed=new Promise((resolve,reject)=>{
	resolve("loggin successfully");
});

promed.then((result)=>{
	console.log(result);
}).catch((error)=>{
	console.log(error);
}).finally(()=>{
	console.log("finally execute completed");
});