class Car{
  brand;
  model;
  speed;
  isTrunkOpen;
  constructor(carDetails){
    this.brand=carDetails.brand;
    this.model=carDetails.model;
    this.speed=0;
  }
  displayInfo(){
    console.log(`${this.brand} ${this.model} ${this.speed}`)
  }
  go(){
    if(this.speed<=95 && this.isTrunkOpen===false){
      this.speed=this.speed+5;
    }
    else if(this.isTrunkOpen===true){
      console.log('the trunk is open. cant go');
    }
    else{
      console.log('Too high speed...')
    }
    
  }
  brake(){
    if(this.speed>=5){
      this.speed=this.speed-5;
    }
    else{
      console.log('too low speed');
    }
    
  }
  openTrunk(){
    if(this.speed===0){
      this.isTrunkOpen=true;
    }
    else{
      console.log('the car is moving. Cant open trunk');
    }
    
  }
  closeTrunk(){
    this.isTrunkOpen=false;
  }

}
class RaceCar extends Car{
  acceleration;
  isTrunkOpen=undefined;
  constructor(carDetails){
    super(carDetails);
    this.acceleration=carDetails.acceleration;
  }
  go(){
    if(this.speed<=300-this.acceleration){
      this.speed+=this.acceleration;
    }
    else{
      console.log('too high speed');
    }
  }
  brake(){
    if(this.speed>=this.acceleration){
      this.speed=this.speed-this.acceleration;
    }
    else{
      console.log('too low speed');
    }
    
  }
}
const car1=new Car({
  brand:'Toyota',
  model:'Corolla'
});
const car2=new Car({
  brand:'Tesla',
  model:'Model3'
})
