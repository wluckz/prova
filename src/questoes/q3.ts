/*

Crie um programa que calcule o preço final de um produto após a aplicação de um desconto. O usuário
fornecerá o preço original e a porcentagem de desconto, e o programa retornará o valor do desconto e o
preço final.
Requisitos:


• Crie uma função calcular_desconto(preco, porcentagem):
o Recebe o preço original do produto e a porcentagem de desconto.
o Retorna o valor do desconto em si (não o preço final).

• Crie uma função calcular_preco_final(preco, desconto):
o Recebe o preço original e o valor do desconto.
o Retorna o preço final do produto após o desconto.


• Implementação: Solicite ao usuário o preço do produto e a porcentagem de desconto. Chame a função
calcular_desconto() para obter o valor do desconto. Em seguida, chame a função
calcular_preco_final() para obter o preço final. Imprima ambos os resultados, o valor do desconto e o
preço final, de forma clara.


export function questao3():void{

function calcular_desconto (preco:number, desconto:number){
if(desconto > 0){
    desconto=desconto/100
}
if(desconto > 0){
    let descontoFinal :number = preco * desconto
    return descontoFinal
}
}

function calcular_preco_final(preco:number, descontoFinal:number){
    let valorFinal = preco - descontoFinal
    return valorFinal

}

let preco :number = Number(prompt("Digite o preço do produto"))
let desconto :number = Number(prompt("Digite o desconto do produto"))

let descontoFinal:any=calcular_desconto(preco, desconto)

let valorFinal=calcular_preco_final(preco, descontoFinal)

console.log("valor do desconto: "+descontoFinal)
console.log("preço final: "+valorFinal)
}

*/