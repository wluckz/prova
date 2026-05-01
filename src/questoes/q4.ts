/*

As organizações Tabajara resolveram dar um aumento de salário aos seus
diversos colaboradores e lhe contrataram para desenvolver o programa que irá calcular esses reajustes.
Faça um programa que recebe o salário de um colaborador e o reajuste segundo o seguinte critério,
baseado no salário atual:

1. salários até R$980,00 (incluindo): aumento de 20%
2. salários entre R$980,00 e R$1500,00: aumento de 15%
3. salários entre R$1500,00 e R$3500,00: aumento de 10%
4. salários de R$ 3500,00 em diante: aumento de 5% Após o aumento ser realizado, informe na tela:

● Salário antes do reajuste;
● Percentual de aumento aplicado;
● Valor do aumento;
● Novo salário, após o aumento.


export function questao4():void{

let salarioColaborador : number = Number(prompt("digite o seu salario atual: "))
let aumento =0
let valorAumento =0
let novoSalario =0

if (salarioColaborador < 980.00){
    aumento = (20/100)
    valorAumento = salarioColaborador * aumento
}
else if (salarioColaborador > 980.00 && salarioColaborador < 1500.00){
    aumento = (15/100)
    valorAumento = salarioColaborador * aumento
}
else if (salarioColaborador > 1500.00 && salarioColaborador < 3500.00){
    aumento = (10/100)
    valorAumento = salarioColaborador * aumento
}
else{
    aumento = (5/100)
    valorAumento = salarioColaborador * aumento
}

novoSalario =  salarioColaborador+valorAumento



console.log("Salário antes do reajuste: "+salarioColaborador)
console.log("Percentual de aumento aplicado: "+aumento)
console.log("Valor do aumento: "+valorAumento)
console.log("Novo salário, após o aumento: "+novoSalario)


}
*/
