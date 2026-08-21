 class bottleMaker {
    constructor(public name:string, public price:number){

 }
}

 let b1 = new bottleMaker("Masala", 10);

 class HumanMaker {
    age = 0;
    constructor(public name:string, public isHandsome:boolean){

    }
 }

 let h1 = new HumanMaker("John", true);

////////////////////////////////////////////////////

class bottleMaker2 {

    constructor(public name:string){
        this.name = name;
    }
}

let b = new bottleMaker2("milton");
b.name = "campus" // can access a public element

///////////////////////////////////////////

class bottleMaker3 {
    constructor(private name:string){
        this.name = name;
    }
}

class MetalBottleMaker extends bottleMaker3{
    constructor(name:string){
        super(name);
    }
    getValue(){
        // console.log(this.name); // private prop can not be accessed outside the object

    }
}

let ba = new bottleMaker3("Milton");

//if we make it protected then , the class inherits
//this class will also have access to it

//readOnly

class User{
    constructor(public readonly name:string){
        this.name = name;

    }

    changeName(){
        // this.name = "hello"; //erropr
    }
}

let bd = new User("Ankit");
// bd.name = "Azit"; //error
bd.changeName();


/////////////////////////////////////////////////

class User2{
    constructor(public name:string){
        this.name = name;
    }

    getName(){
        return this.name;
    }

    setName(value:string){
        this.name = value;
    }
}

let u1 = new User2("ankit");
u1.getName();
// u1.setName("Azit");

//instead of getter and setter we can use
//get set methods

class User4{
    constructor(public _name:string,public age:number){
    }

    get name(){
        return this._name;
        //_ is used because we want to highlight it
    }
    set name(value:string){
        this._name = value;
    }
}

let u3 = new User4("ankit",23);

////////////////////////////////////////////////////
//static members
//on putting static in front of the variables 
// we can access them without creating a instance of the
//object

class Shery {
    static version = 1.0;

    static getRandomNumber(){
        return Math.random();
    }
}
////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////
//abstract class

class CookingEssentials{
    constructor(protected gas:number,public gasKaName:string){

    }
}

class sabji extends CookingEssentials{

}

////////////////////////////////////////////////////////////////////////////////
//function types
//callback inside the functions

function abcde(name:string,cb: (value:string)=>void){

}
abcde("harsh",(value:string) =>{
    console.log(value);
});

function newOne(name:string,cb:(value:number)=>number){
    cb(5);
};

newOne("ankit",(value:number)=>{
    console.log("ankit");
    return 5;
})
/////////////////////////////////////////////////////////////////////////////
//
//Rest operators or spread operator
// ...args

function sum(...arr:number[]){
    console.log(arr);     
}

sum(1,2,3,4,5,6,7,8,9,10);

// aso spread operator

var arr = [20,12,1,3,1,3,5]
var arr2 = [...arr];
console.log(arr2);
////////////////////////////////////////////////////////////////////

//function overloading ->same name of the functiona nd different params

// ts function signature
function ab(a:string):void;
function ab(a:string,b:number):number;

function ab(a:string,b?:number): void | number {
    if(typeof a==="string" && typeof b==="undefined"){
        console.log("hey first function called");
    }
    else if(typeof a==="string" && typeof b==="number"){
        return 123;
    }
    else throw new Error("Something went wrong");
}

ab("hey");