const numeros = [];
var contadorIntervalo = 0;

// Lê 10 números e armazena no array
for (var i = 0; i < 10; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Verifica quantos números estão no intervalo de 10 a 50
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] >= 10 && numeros[i] <= 50) {
        contadorIntervalo++;
    }
}

alert("Quantidade de números no intervalo de 10 a 50: " + contadorIntervalo);
