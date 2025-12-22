//print only keys
const hello={name:"Praveen",age:23}
    console.log(Object.keys(hello));

//print only values
const h={name:"Praveen",age:23}
    console.log(Object.values(h));

//print both keys and values
const abc={name:"Praveen",age:23};
console.log(Object.entries(abc));

//Assigning values to te keys
const a = { x: 1 };
const b = { y: 2 };
const c=Object.assign(a,b);
console.log(c);

//Prevents changes to an object
const obj = { a: 10 };
Object.freeze(obj);
obj.a = 20;
console.log(obj.a);



let obj1={
    name:"Praveen",
    print:()=>{
        console.log(this.name);
        }

}

obj1.print()
