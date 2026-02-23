function palindrome() {

    // Récupération du mot saisi
    let mot = document.getElementById("id-mot-saisi").value;

    // Mettre en minuscule
    let motMinuscule = mot.toLowerCase();

    // Inverser le mot
    let motInverse = motMinuscule.split("").reverse().join("");

    // Vérification
    if (motMinuscule === motInverse && motMinuscule !== "") {
        document.getElementById("resultat").textContent =
            "C'est un palindrome !";
    } else {
        document.getElementById("resultat").textContent =
            "Ce n'est pas un palindrome.";
    }
}
