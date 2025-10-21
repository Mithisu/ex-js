class Produto{
    constructor(){
        this.nome = "miojo"
        this.preco = 2.00
        this.estoque = 20 
    }
    comprar(qtd){
        this.estoque = this.estoque - qtd  
        if(this.estoque <= 0){
            console.log("não há estoque para comprar")
            this.estoque = qtd + this.estoque
        }
    }
    repor(qtd){
        this.estoque = qtd + this.estoque
    }
    mostrar_estoque(){
        console.log(`O estoque atual é ${this.estoque}`)
    }
}
module.exports = Produto