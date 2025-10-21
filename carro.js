class Carro {
    constructor(a) {
        this.a = a = 0
    }
    acelerar() {
        this.a += 10
    }
    frear() {
        if (this.a <= 0) {
            console.log("a velocidade não pode ser menor que 0 km/h")
        }
        else {
            this.a -= 10
        }
    }
    mostrarvel() {
        console.log(`a velocidade atual é ${this.a}`)
    }
}
module.exports = Carro