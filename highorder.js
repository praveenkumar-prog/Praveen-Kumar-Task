// const radius=[1,2]
// function areaofcircle(r){
//     return Math.PI*r*r;
// }
// function areaofcircumference(r){
//     return 2*Math.PI*r;
// }
// function calculate (arr,logic){
//   const output =[];
//     for(let i=0;i<arr.length;i++)
//         output.push(logic(radius[i]));
    
//     return output;
    
// }
// console.log(calculate(radius,areaofcircle));
// console.log(calculate(radius,areaofcircle));

function sayHello() {
  console.log("Hello");
}

function doSomething(Hai) {
  Hai();   // calling the function passed
}

doSomething(sayHello);



