function somar() {

    var numero1 = Number(document.getElementById("n1").value);
    var numero2 = Number(document.getElementById("n2").value);

    var resultado = numero1 + numero2;

    document.getElementById("resultado").innerText =
        "Resultado: " + resultado;
}
