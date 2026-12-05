// 1. Define the class
class Dog {
  // The constructor sets up initial properties when a new object is created
  constructor(name, gender, age) {
    this.name = name;
    this.gender = gender;
    this.age = age;
  }

  // A method (a function belonging to the class)
  bark() {
    console.log(`${this.name}, ${this.gender}, ${this.age} years old says: Woof!`);
  }
}

// 2. Create instances (objects) from the class using 'new'
const dog1 = new Dog("Buddy", "Female", 7);
const dog2 = new Dog("Babi", "Male", 3);

// 3. Access properties and call methods
console.log(dog1.age); // Output: Golden Retriever
dog1.bark();             // Output: Buddy says: Woof!
dog2.bark();             // Output: Max says: Woof!
