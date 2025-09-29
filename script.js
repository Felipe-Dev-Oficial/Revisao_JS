var name = "Felipe";
let idade = 19;
const tarefas = ["Banho", "lavar roupas", "passear cachorro"];

console.log (name);
console.log (idade);
console.log (tarefas);

let num=10;
let number=20;

console.log(++num);
console.log(number+= 20)
console.log(10 * "10");
//a soma deve ser feita antes de ser exibida

console.log(typeof tarefas);
//exibe o tipo de variável

console.log(Array.isArray(tarefas));
//verifica especificamente se um objetvo é um array 
console.log(Number.isNaN(10 * "ble"));
//verifica especificamente se uma variavel é NaN

if(name === String(name)){
    console.log("verdadeiro");
} else {
    console.log("falso");
};