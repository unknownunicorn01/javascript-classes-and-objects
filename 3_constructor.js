//in this file we will learn about constructor in javascript 
//constructor in javascript is like init in python which  is use to initilise, this will run even if you dont console but only by calling class

class cars{
  constructor(brand,name){
    this.brand=brand;
    this.name=name;
    console.log(`brand= ${brand} and name= ${name}`);
  }
}
let call = new cars("bugati","Shikhar");