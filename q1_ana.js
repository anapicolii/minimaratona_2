function executar() {
    let vetor = document.getElementById("vetor").value
        .split(",")
        .map(Number);

    let alvo = Number(document.getElementById("alvo").value);

    for (let i = 0; i < vetor.length; i++) {
        for (let j = i + 1; j < vetor.length; j++) {
            if (vetor[i] + vetor[j] === alvo) {
                document.getElementById("saida").innerHTML =
                    `[${i}, ${j}]`;
                return;
            }
        }
    }

    document.getElementById("saida").innerHTML = "Sem solução";
}