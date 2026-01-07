import test from "node:test";
import assert from "node:assert/strict";
import Animal from "./classes/animal.js";
import Zoo from "./classes/zoo.js";
import Dog from "./classes/dog.js";
import Cat from "./classes/cat.js";

const animal1 = new Animal();
const dog1 = new Dog();
const cat1 = new Cat();
const zoo1 = new Zoo();
zoo1.addAnimal(dog1);
zoo1.addAnimal(cat1);

test("is Animal.eat() increases energy?...", ()=>{assert.strictEqual(animal1.eat(200), 100)});
test("is Dog.speak() returns Woof! and Cat.speak() returns Meow!", ()=>{assert.deepStrictEqual(dog1.speak(), cat1.speak()), ["Woof!", 'Meow!']})
test("is Zoo.addAnimal() throws an Error when adding something that is not an Animal?", ()=> {assert.throws(()=>{zoo1.addAnimal("hello")})});
test("is Zoo.makeAllSpeak() returns the correct array?...", ()=>{assert.deepStrictEqual(zoo1.makeAllSpeak(), ['Woof!', 'Meow!'])});