function executar() {
    let texto = document.getElementById("texto").value;

    let contador = 0;

    for (let caractere of texto) {

        if (caractere === "(") {
            contador++;
        }

        if (caractere === ")") {
            contador--;
        }

        if (contador < 0) {
            document.getElementById("saida").innerHTML = "Inválido";
            return;
        }
    }

    if (contador === 0) {
        document.getElementById("saida").innerHTML = "Válido";
    } else {
        document.getElementById("saida").innerHTML = "Inválido";
    }
}