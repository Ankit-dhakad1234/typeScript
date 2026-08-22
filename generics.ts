console.log("hello from generic")
//generic functions 
function a<T>(a:T) {
    // console.log(a);
}

a<string>("ankit");
a<number>(12);

function another<H>(a:H,b:string,c:number){
    // console.log(a+b+c);
}
another<number>(55,"ankit",55);

///////

function log<T>(val:T){
    // console.log(val);
}

log(12); // it will infer T here also , if we dont give <T> as <number>

////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//generic interfaces

interface halua<T>{
    name:string;
    age:number;
    key:T;
}

function abc(obj:halua<string>){
    // obj.key.
}
abc({name:"foo",age:21,key:"asdf"});


//////////////////////////////////////////////////////////////////
//type casting and type assertion

let t:any = 12;

// (t as string). 
// (a<number>). 

///////////////

let d = Number("12"); //typecasting 
console.log(typeof a); //will give number

let ss:null|undefined|string;
ss = "hey";
// ss!. (! means this ss cant be null, undefined)
