class parent{
  constructor(name){
    this.name=name;
  }
  work(){
    console.log("to earn");
  }
  earn(){
    console.log("to provide");
  }
  eat(){
    console.log("eat food");
  }
}
class child extends parent{
  constructor(name){
    super(name);
    this.name=name;
  }
  work(){
    super.eat();  // this will print eat function fron parent class before work function in child class
    console.log("playing game");
  }
}

// let b = new parent("Shikhar");
let a = new child("Shikhar Dutta");