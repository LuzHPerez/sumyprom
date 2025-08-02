function calcular() {
    let numero;
    let sumaImpares = 0;
    let sumaPares = 0;
    let cantidadPares = 0;

    do {
        numero = parseInt(prompt("Ingrese un número (0 para terminar):"), 10);

        if (numero !== 0) {
            if (numero % 2 === 0) {
                sumaPares += numero;
                cantidadPares++;
            } else {
                sumaImpares += numero;
            }
        }
    } while (numero !== 0);

    let promedioPares = cantidadPares > 0 ? (sumaPares / cantidadPares) : 0;

    alert("Suma de números impares: " + sumaImpares +
          "\nPromedio de números pares: " + promedioPares.toFixed(2));
}