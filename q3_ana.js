function executar() {

    let palavra1 = document.getElementById("palavra1").value
        .toLowerCase();

    let palavra2 = document.getElementById("palavra2").value
        .toLowerCase();

    let p1 = palavra1.split("").sort().join("");
    let p2 = palavra2.split("").sort().join("");

    if (p1 === p2) {
        document.getElementById("saida").innerHTML =
            "São anagramas";
    } else {
        document.getElementById("saida").innerHTML =
            "Não são anagramas";
    }
}