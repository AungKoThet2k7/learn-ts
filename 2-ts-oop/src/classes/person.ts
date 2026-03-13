import { gender } from "./../types/gender";

class Person {
  public myName: string;
  public myAge: number;
  public myGender: gender;
  constructor(name: string, age: number, gender: gender) {
    this.myName = name;
    this.myAge = age;
    this.myGender = gender;
  }

  intro(){
    return `My name is ${this.myName} and I am ${this.myAge} years old. I am a ${this.myGender}`
  }
}
 export default Person;