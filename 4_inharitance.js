//in this file we are going to learn about inharitance in javascript
class person{
  constructor(){
    this.species="homo sipeioin";
  }
  alive(){
    console.log("Alive");
  }
  eat(){
    console.log("Eat food");
  }
  work(){
    console.log("Work nothing ");
  }
}
class eng extends person{
  work(){
    console.log("built new things");  //this will override the function work in the person class. 
  }
}
let p1 = new person();
let e1 = new eng();
// console.log();