function construirePyramide() {

    let nombre = document.getElementById("ligne-pyramide").value;
    let pyramide = "";
    let etoiles = "********************"; // réserve d'étoiles

    for (let i = 1; i <= nombre; i++) {
        pyramide += etoiles.slice(0, i) + "<br>";
    }

    document.getElementById("pyramide").innerHTML = pyramide;
}
