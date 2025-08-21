class sum{
  nam="shikhar";
  add(a,b){
    return a+b;
  }
  name(){
    let FullName=this.nam;
    return FullName;
  }
}
a=new sum;
console.log(a.add(1,2));
console.log(a.add(8,2));
console.log(a.add(7,2));
console.log(a.name());