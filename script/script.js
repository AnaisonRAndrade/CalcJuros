import entradaDados from 'readline-sync';

let valorDevido = Number(entradaDados.question("Informe o valor devido: R$ "));
// valorDevido <= 0 ? console.log("O valor da divida deve ser maior que zero"): "";
if(valorDevido <= 0){
    console.log("O valor da divida deve ser maior que zero");
    process.exit()
}

let diaAtrasado = Number(entradaDados.question("Informe os dias de atraso: "));
// diaAtrasado <= 0 ? console.log("Encerra") : "" ;
if(diaAtrasado <= 0){
    console.log("Vocês está em dias.");
    process.exit()
}
let juros;
// let verfValor = (diaAtrasado >= 15) ?  valorDevido * 0.10 + valorDevido  : juros = valorDevido * 0.05 + valorDevido;
let verfValor = (diaAtrasado >= 15) ?  juros = 0.10 : juros = 0.05;
let valorTotal = valorDevido + (valorDevido * juros);;
console.log("");

console.log("Valor original da dívida: R$ "+valorDevido);
console.log("Dias atrasados: "+diaAtrasado);
console.log("Taxa de Juros: "+juros*100+'%');


console.log("Valor total com juros: R$ "+valorTotal.toFixed(2));