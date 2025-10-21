let Pessoa = require('./pessoa.js');
const p = new Pessoa('Henrique', 17);
let CalcuSmp = require('./calculadora.js')
const c = new CalcuSmp(5, 20);
let Carro = require('./carro.js');
const v = new Carro();
let Dog = require('./Cachorro.js');
const d = new Dog();
let Produto = require('./Produto.js')
const pd = new Produto();


p.apresentar();
//pessoa

c.somar();
c.subtrair();
c.multiplicar();
c.dividir();
//calculadora

v.acelerar();
v.acelerar();
v.mostrarvel();
v.frear();
v.frear();
v.mostrarvel();
v.frear();
v.mostrarvel();
//carro

d.latir('jake', 'Bull Terrier')
//Cachorro

pd.comprar(70);
pd.comprar(4);
pd.repor(74);
pd.comprar(30);
pd.mostrar_estoque();
//produtos