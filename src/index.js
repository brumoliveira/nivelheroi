let vitoria = 50
let derrota = 17

let resposta = ranking(vitoria, derrota)

console.log (`O herói tem saldo de ${resposta[0]} e está no nível ${resposta[1]}`)


function ranking(V, D) {

    let saldo = V - D
    let nivel

    if (saldo<=10) 
    {
        nivel = "Bronze"
    } 
    else if (saldo >= 11 && saldo <= 20) 
    {
        nivel = "Bronze"
    } 
    else if (saldo >= 51 && saldo <= 80)
    {
        nivel = "Prata"
    } 
    else if (saldo >= 81 && saldo <= 90) 
    {
        nivel = "Diamante"
    } 
    else if (saldo >= 91 && saldo <= 100) 
    {
        nivel = "Lendário"
    } 
    else (saldo >= 101) 
    {
        nivel = "Imortal"
    }
    
    return [saldo, nivel]
}