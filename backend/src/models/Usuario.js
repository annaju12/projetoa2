export default class Usuario {
    constructor(nome, email) {
        this.id = Date.now();
        this.nome = nome;
        this.email = email;
    }
}
