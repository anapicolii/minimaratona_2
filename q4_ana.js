function executar() {

    let texto = document.getElementById("texto").value;

    if (texto.length === 0) {
        document.getElementById("saida").innerHTML = "";
        return;
    }

    let resultado = "";
    let contador = 1;

    for (let i = 1; i <= texto.length; i++) {

        if (texto[i] === texto[i - 1]) {
            contador++;
        } else {

            resultado += texto[i - 1];

            if (contador > 1) {
                resultado += contador;
            }

            contador = 1;
        }
    }

    if (resultado.length < texto.length) {
        document.getElementById("saida").innerHTML = resultado;
    } else {
        document.getElementById("saida").innerHTML = texto;
    }
}