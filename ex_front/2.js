// definir a função
function helloWorld() {
    console.log("hello, World!")
}

// chamar a função
helloWorld()

// retorno

function helloworld() {
    return "Hello, World!"
}

let x = helloworld()
console.log(x)


// parâmetros 
function hello(name) {
    
   // return "Hello, " + name + "!"
   return `Hello, ${name}!`
}
console.log(hello("Isaque"))
console.log(hello("Iasmin"))

let prof = "Denny"
console.log(hello(prof))

// somar, subtrair, ...
function somar(a, b) {
    const resultado = a + b
    return resultado
}

console.log(somar(1, 2))
console.log(somar(5, -2))
console.log(somar(1234, 5678))

function subtrair(x, y) {
    return x - y
}

let n1 = 5
let n2 = 6
let resultado = subtrair(n1, n2)
console.log(`${n1} - ${n2} = ${resultado}`)
console.log(n1 + " - " + " = " + resultado)