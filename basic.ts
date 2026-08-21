let a:number;
a=12;

let b:string|number;
b = "Hello";
b = 51;

let c:unknown;
c = "Hello";
c = 51;
c = true;

if(typeof c === "string"){
    c.toUpperCase(); 
}

// let d:unknown;
// d = 52;
// d = "Hello";

// d.toUpperCase();

//void
//in a function we need to define the return type of the 
// function, if we don't want to return anything we can use void as the return type of the function
function abc():void {
    console.log("Hello");
}

// null
let d:string|null;
d = "Hello";
d = null;

//never
// function abcd():never{
//     while(true){
//         // This function will never return
//     }
// }

// abcd();
// console.log("This line will never be executed because the function abcd() never returns.");

//type annotation for arrays
let arr1:number[] = [1,2,3,4,5];
let arr2:Array<string> = ["Hello","World"];
let arr3:(string|number)[] = ["Hello",1,"World",2];

//type annotation for objects
let obj1:{name:string,age:number} = {name:"John",age:30};
let obj2:{[key:string]:string|number} = {name:"John",age:30,city:"New York"};

//type annotation for functions
function add(a:number,b:number):number{
    return a+b;
}
//interface ->is the blueprint of the object, 
// it defines the structure of the object

interface User {
    name:string;
    email:string;
    age:number;
}
function getData(obj:User){
    obj.age = obj.age + 1;
}

getData({name:"John",email:"john@example.com",age:30});
getData({name:"Jane",email:"jane@example.com",age:25});
 
//entending interfaces

interface Person {
    name:string;
    age:number;
    password:string;
}

//its like inheritence from person to admin, 
//so admin will have all the properties of person and also the property of admin

interface admin extends Person{
    admin:boolean;
}
function adminData(obj:admin){
    obj.age = obj.age + 1;
}
//two interfaces can be merged together, if they have the same name,
//so we can define use the all the properties of the both interfaces in the same function

//Type alliases

type one = number;
let k:one;
k = 5;

type value = string|number|boolean;
let m:value;
m = "Hello";
m = 5;
m = true;

////////////////////////////////////
//interesection

type User1 = {
    name:string;
    email:string;
    // age:number;
}

type Admin1 = User1 & {
    admin:boolean;
    getDetails(user:string):void;
    // age:number;
}

function acbs(a:Admin1){
    a.getDetails("Hello");
}

//doifference between interface and type alias
//interface can be merged together, but type alias cannot be merged together
//interface can be extended, but type alias cannot be extended
//interface can be implemented by a class, but type alias cannot be implemented by a class

//
type Role = "admin"|"user"|"guest";

function redirectBasedOnRole(role:Role):void{
    if(role === "admin"){
    console.log("Redirect to admin dashboard");
    return;
    }
    if(role === "user"){
        console.log("Redirect to user dashboard");
        return;
    }       
    // console.log("Redirect to guest dashboard");
    role;
}

////////////////////////////////////////////////////////////////////////
//functions

function makeOrder(order:string){
    if(!order) return null;
    return order;
}

function logChai():void{
    console.log("Hello");
}
// function orderChai(type?:string){

// }

function orderChai(type:string="Masala"){
    
}

function createChai(order:{
    type:string;
    quantity:number;
    size:"small"|"large"
}):number{
    return 4
}

//////////////////////////////////////////////////
//arrays,enums,tuples

const flavour:string[] = ["masala","adrak"];
const prices:number[] = [10,20]

const rating:Array<number> = [4,5,3,2,1];

type chai = {
    name:string;
    price:number;
}

const menu:chai[] = [
    {name:"masala",price:10},
    {name:"adrak",price:20}
]
// menu.push({name:"ginger",price:30});

const cities:readonly string[] = ["Delhi","Mumbai","Bangalore"];
// cities.push("Chennai"); //error because cities is readonly

//multidimensional arrays
const table:number[][] = [
    [1, 2, 3],
    [4, 5, 6]
]

//tuples

let chaiTuple:[string,number];
chaiTuple = ["Masala",10];
// chaiTuple = [20,"Adrak"]; //error because the first element should be string and second should be number

let userInfoTuple:[string,number,boolean?];
userInfoTuple = ["John",30,true];
userInfoTuple = ["Jane",25]; //optional boolean

const location:readonly [number,number] = [12.34,56.78];

//named tuple
const chaiItems:[name:string,price:number] = ["Masala",10];

//Enums./././././

enum CupSize {
    Small,
    Medium,
    Large
}

const size = CupSize.Large

enum Status {
    pending = 100,
    completed, //101 automatically assigned the next value
    failed //102
}

enum ChaiType {
    MASALA = "Masala",
    ADRAK = "Adrak",
    GREEN = "Green"
}

