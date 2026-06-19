function executar() {

    let vetor = document.getElementById("vetor").value
        .split(",")
        .map(Number);

    if (vetor.length === 0) {
        document.getElementById("saida").innerHTML = 0;
        return;
    }

    let atual = 1;
    let maior = 1;

    for (let i = 1; i < vetor.length; i++) {

        if (vetor[i] > vetor[i - 1]) {
            atual++;
        } else {
            atual = 1;
        }

        if (atual > maior) {
            maior = atual;
        }
    }

    document.getElementById("saida").innerHTML = maior;
}