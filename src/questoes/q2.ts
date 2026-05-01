/*

Faça um programa que leia nome, horas trabalhadas, salário-hora e sexo de um grupo de operários. Ao
final de cada solicitação pergunte se o usuário quer continuar ou não o programa.
Calcule e imprima:
● Salário total dos funcionários, o maior salário, juntamente com o nome de quem o recebeu;
● O número de funcionários do sexo masculino e feminino cadastrado;
● O percentual de funcionários homens e mulheres cadastrados.

*/

export function questao2():void{

let nome = prompt("digite seu nome")
let sexo = prompt("informe seu sexo: masc/fem")
let horasTrabalhadas:number = Number(prompt("digite sua quantidade de horas trabalhadas"))
let salárioHora:number = Number(prompt("digite seu salario por hora trabalhada"))
let continuar = prompt("deseja continuar? s/n")

let nomeMaiorSalario
let maiorSalario=0
let SalárioTotal=0

let masc=0
let fem =0
let percentual =0

while( continuar === "s"){

    if(salárioHora > maiorSalario){
        salárioHora = salárioHora + maiorSalario
        nomeMaiorSalario = nome
    }

    SalárioTotal = SalárioTotal + salárioHora

    if(sexo === "masc"){
    masc++    
    }
    else if(sexo === "fem"){
        fem++   
    }

    percentual = masc + fem
      
nome = prompt("digite seu nome")
sexo = prompt("informe seu sexo: masc/fem")
horasTrabalhadas= Number(prompt("digite sua quantidade de horas trabalhadas"))
salárioHora= Number(prompt("digite seu salario por hora trabalhada"))
continuar = prompt("deseja continuar? s/n")
}

console.log("salario total dos funcionarios: "+SalárioTotal)
console.log("maior salário: "+maiorSalario)
console.log("nome de quem o recebeu o maior salário: "+nomeMaiorSalario)
console.log("funcionarios do sexo masculino cadastrados: "+masc)
console.log("funcionarios do sexo feminino cadastrados: "+fem)
console.log("percentual de funcionários homens e mulheres cadastrados"+percentual)

}