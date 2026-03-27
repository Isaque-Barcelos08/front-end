function Rolar() {
    const dado = Math.floor(Math.random() * 6 + 1)
    return dado
}

console.log(Rolar())

function RolarN() {
    const n = Math.floor(Math.random() * 100 + 1)
    const dadoN = Math.floor(Math.random() * n + 1)
    return dadoN    
}

console.log(RolarN())

function Jogar() {
    const jokenpo = Math.floor(Math.random() * 3 + 1)
    if (jokenpo === 1) {
        return "P2: Pedra!"
    } else if (jokenpo === 2) {
        return "P2: Papel!"
    }
    return "P2: Tesoura!"
}

console.log(Jogar2())

function Vencedor() {
    const vendedor
}