//lets learn about classes in javascript
class taxes{
  calcTax(salary,tax){
    console.log(salary-(salary*tax/100));
  }
}
let emp1={
  salary: 50000,
}
emp1.__proto__=new taxes;  //for defining classes in js 
console.log(emp1.calcTax(emp1.salary,10));