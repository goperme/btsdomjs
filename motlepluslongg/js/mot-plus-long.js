// On récupère le texte de la citation
let citation = document.getElementById("citation").textContent;

// 1. On utilise replace() pour enlever la ponctuation (ici l'apostrophe et le point) 
// et on remplace par un espace pour séparer correctement les mots.
let texteNettoye = citation.replace(/['.]/g, " ");

// 2. On utilise split() pour transformer la chaîne de caractères en un tableau de mots.
let tableauMots = texteNettoye.split(" ");

let motLePlusLong = "";

// On parcourt le tableau pour trouver le mot avec le plus de caractères
for (let i = 0; i < tableauMots.length; i++) {
    if (tableauMots[i].length > motLePlusLong.length) {
        motLePlusLong = tableauMots[i];
    }
}

// On affiche le résultat dans le paragraphe prévu à cet effet
document.getElementById("motPlusLong").textContent = "Le mot le plus long est : " + motLePlusLong;