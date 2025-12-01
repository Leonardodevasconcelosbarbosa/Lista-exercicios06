const numeros = [];
var encontrouZero = false;

// Lê 5 números e armazena no array
for (var i = 0; i < 5; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Verifica se existe algum zero no array
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] === 0) {
        encontrouZero = true;
        break; // sai do loop assim que encontrar o zero
    }
}

if (encontrouZero) {
    alert("Existe pelo menos um número igual a zero.");
} else {
    alert("Nenhum número é igual a zero.");
}
