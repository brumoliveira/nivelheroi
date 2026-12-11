let V = 93
let D = 17

function ranking(V, D) {

    let saldo = V - D
    let nivel

    switch (true) {

        case saldo <= 10:
        nivel = "Ferro"
        break;

        case saldo >= 11 && saldo <= 20:
        nivel = "Bronze"
        break;

        case saldo >= 21 && saldo <= 50:
        nivel = "Prata"
        break;

        case saldo >= 51 && saldo <= 80:
        nivel = "Ouro"
        break;
       
        case saldo >= 81 && saldo <= 90:
        nivel = "diamante"
        break;
    
        case saldo >= 91 && saldo <= 100:
        nivel = "Lendário"
        break;
    }

    return [saldo, nivel]
}

console.log (`O herói tem saldo de ${return0} e está no nível ${return1}`)