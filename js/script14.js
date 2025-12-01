const numeros = [];

// Lê 7 números e armazena no array
for (var i = 0; i < 7; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

alert("Números pares digitados:");

// Percorre o array e exibe apenas os pares
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        alert(numeros[i]);
    }
}
