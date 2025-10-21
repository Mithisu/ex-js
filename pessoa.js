class Pessoa{
    constructor(nome, idd){
        this.nome = nome
        this.idd = idd
    }
    apresentar(){
        console.log(`Olá, meu nome é ${this.nome} e minha idade é ${this.idd}`)
    }
}
module.exports = Pessoa