export default class Animal{
    #energy
    constructor(name){
        this.name = name;
        this.#energy = 100;
    };
    getEnergy(){
        return this.#energy;
    };
    eat(amount){
        if (amount <= 0){
            throw new Error("it is not a positive number: ");
        } else {
            this.#energy += amount;
            if (this.#energy > 100){
                this.#energy = 100;
                return this.#energy
            };
        };
    };
    speak(){
        return `${this.name} makes a sound: `;
    };
};