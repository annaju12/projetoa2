export default class Usuario {
    constructor(name, email, age) {
        this.id = Date.now();
        this.name = name;
        this.email = email;
        this.age = age;
    }
}
