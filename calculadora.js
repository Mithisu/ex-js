class CalcuSmp{
    constructor(a, b){
        this.a = a
        this.b = b
    }
    somar(){
        console.log(`a soma de ${this.a} e ${this.b} é igual a ${this.a + this.b}`)
    }
    subtrair(){
        console.log(`a subtração de ${this.a} e ${this.b} é igual ${this.a - this.b}`)
    }
    multiplicar(){
        console.log(`a multiplicação de ${this.a} e ${this.b} é igual ${this.a * this.b}`)
    }
    dividir(){
        console.log(`a divisão de ${this.a} e ${this.b} é igual ${Math.floor(this.a / this.b * 100) / 100}`)
    }
}
module.exports = CalcuSmp