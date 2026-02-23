let mangas = ["Naruto", "One Piece", "DBZ", "Bleach", "HxH", "JJK", "Spy x Family", "Sakamoto Days", "JJBA", "HnK", "Boruto"];


function tirage() {

    // Nombre aléatoire
    let indexAleatoire = Math.floor(Math.random() * mangas.length);

    // Manga tiré
    let resultat = mangas[indexAleatoire];

    // Affichage
    document.getElementById("affichage").textContent =
        "Le manga tiré au sort est :";

    document.getElementById("aleatoire").textContent = resultat;
}
