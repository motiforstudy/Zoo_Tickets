import Animal from "./animal.js";

export default class Zoo{
    #animals
    constructor(){
        this.#animals = [];
    };
    addAnimal(animal){
        if (!Animal.prototype.isPrototypeOf(animal)){
            throw new Error ("you did not enter an object of Animal");
        }
        this.#animals.push(animal);
    };
    makeAllSpeak(){
        let sounds = [];
        for (let animal of this.#animals){
            sounds.push(animal.speak());
        };
        return sounds;
    };
};