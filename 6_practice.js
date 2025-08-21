let DATA= "some data";
class student{
  constructor(name,email){
    this.name=name;
    this.email=email;
  }
  studyData(){
    console.log(DATA);
  }
}

class admin extends student{
  constructor(name,email){
    super(name,email);
  }
  editData(data){
    DATA=data;
    console.log("new DATA = ",DATA);
  }
}

let a = new student("Shikhar Dutta","shikhardutta06@gmail.com");
let b = new admin("admin1","admin007@gmail.com");