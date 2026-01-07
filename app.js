import Animal from "./classes/animal.js";
import Dog from "./classes/dog.js";
import Cat from "./classes/cat.js";
import Zoo from "./classes/zoo.js";

const animal1 = new Animal("Leo");
animal1.eat(100)
const dog1 = new Dog();
const cat1 = new Cat();
const zoo1 = new Zoo();
zoo1.addAnimal(dog1);
zoo1.addAnimal(cat1);
console.log(zoo1.makeAllSpeak());
