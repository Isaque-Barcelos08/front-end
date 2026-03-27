// Geração de números aleatórios
console.log(Math.random())
console.log(Math.random() * 2)
console.log(Math.floor(Math.random() * 3))

// Função para sortear "cara" ou "coroa"
    function sortearCaraouCoroa() {
        const sorteio = Math.floor(Math.random() * 2)
        if (sorteio === 0) {
            return "cara"
        } else{
            return "coroa"
        }
    }
    
    function sortearCaraouCoroa() {
        return Math.floor(Math.random() * 2) === 0 ? "cara" : "coroa"
    }

    console.log(sortearCaraouCoroa())
    console.log(sortearCaraouCoroa())
    console.log(sortearCaraouCoroa())