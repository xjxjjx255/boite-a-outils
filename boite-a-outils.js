console.log("=== Ma Boîte à Outils JavaScript ===")
console.log("===================================")
console.log("Bienvenue ! Cette boîte à outils contient des fonctions utiles.")
console.log("Ouvrez la console pour les utiliser.")

const NOM_OUTIL = "Ma Boîte à Outils JavaScript"
const VERSION = 1.0;
const AUTEUR = "lucas" ;
const ANNEE = 2026 ;

let nombredefonctions = 0

console.log(`====================================================
            | ${NOM_OUTIL} v${VERSION}                           |
            |    Par ${AUTEUR} — 2026                            |                 
            |====================================================|
            | Tapez ${nombredefonctions} pour voir les fonctions |
             ====================================================

`)
 const temperatureCelsius = 25
 const temperatureFahrenheit = temperatureCelsius * 9 / 5 + 32;

console.log("--- Convertisseur de température ---");
console.log(`${temperatureCelsius}°C = ${temperatureFahrenheit}°F`);

let montantTotal = 250
let pourcentage = 20
const montantPourcentage = montantTotal * pourcentage / 100;

console.log(`---calculateur de pourcentage---`)
console.log(`${pourcentage}de ${montantTotal}= ${montantPourcentage}`)

const poids = 70
const taille =1.75
const imc = `${poids} / ${taille} * ${taille}`
const plagenormaleimc = imc >= 18.5 && imc < 25;
console.log("calculateur d imc")
console.log(`Poids:${poids} kg -| Taille :${taille} m`)
console.log(`IMC : ${imc}`);
console.log(`Dans la plage normale (18.5 -25) :${plagenormaleimc}`)

nombredefonctions = nombredefonctions + 3; 
console.log(`\n${nombredefonctions} outil(s) disponible(s) dans la boîte à outils.`);

console.log("verifier si un nombre est pair ou impair")

const nombreAVerifier = 20

if (nombreAVerifier % 2 === 0){
    console.log("le nombre est pair")
}
else{
    console.log("le nombre est impair")
}
let agePersonne = 29;
let categorieage = "";

if(agePersonne < 0){
    categorieage ="ageinvalide";
}
else if(agePersonne < 12 ){
categorieage ="enfant";
}
else if(agePersonne < 18){
    categorieage ="adolescent";
}
else if (agePersonne < 65){
    categorieage="adulte";
}
else {
    categorieage="senior";
}
console.log(`l ${agePersonne} ans et la ${categorieage}`)

const motdepasse ="javascript2026";
const longueurmotdepasse = motdepasse.length
let forcemdp = "";

if(longueurmotdepasse < 6){
 forcemdp = "faible"
}
else if(longueurmotdepasse < 9){
    forcemdp = "moyen"
}
else {
    forcemdp = "fort"
}
console.log(`Le mot de passe: ${motdepasse} et la longueur ${longueurmotdepasse} caracteres`)
console.log(`Force du mot de passe:${forcemdp}`)

const nombreTable = 9
console.log(`table de multiplication de ${nombreTable}`)
for(let i = 0 ; i < 10 ; i++){
    console.log( `${nombreTable} x ${i} = ${nombreTable * i}`)
}
const mot = "javacript";
let compteurvoyelle = 0
for(let i = 0; i < mot.length;i++){
    let lettre = mot[i];
    if(lettre === "a" || lettre === "e"|| lettre === "i" || lettre === "o" || lettre === "u")
    {
        compteurvoyelle++
    }
}
console.log("=== Compteur de voyelles ===")
console.log(`Mot analyse : "${mot}"`)
console.log(`Nombre de voyelles :${compteurvoyelle}`);
console.log("================================")

const hauteur = 5

for (let i = 1 ;i <= hauteur ;i++){
    let ligne = "";
for(let j = 1; j <= hauteur; j++){
    ligne = ligne + "*"
}
console.log(ligne)
}
console.log("====================================")

console.log("fizz buzz")
let i = 0
while ( i < 30){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz")
    }
    else if(i % 3 === 0){
        console.log("fizz")
    }
    else if (i % 5 === 0){
        console.log("Buzz")
    }
    else{
        console.log(i)
    }
    i++;
}
//let secret = Math.floor(Math.random() * 50) + 1;
//let tentative = 0;
//let nombreessai = 0

//while (tentative !== secret) {
    //tentative = Number(prompt("Devinez le nombre (1-50) :"));
    //nombreessai++
    //if(tentative > secret){
      //  console.log(`${tentative} -> trop bas`)
    //}
    //else if (tentative < secret)(
       // console.log(`${tentative} -> trop haut`)
    //)
   // else{
     //   console.log(`${tentative} bravo tu a trouver le bon nombre en ${nombreessai}`)
    //}
//}

//let ba = 2;
//let expos = 10;
//let result = 1;          
//let compteur = 0;

//while (compteur < expos) {
  //  result = result * ba;
    //compteur++;
   // console.log(`Étape ${compteur} : ${bas}^${compteur} = ${result}`);
//}
//console.log(`Résultat final : ${ba}^${expos} = ${result}`);

let base225= 3;
let exposant225 = 5;
let resultat215 = 1;
let compteur26 = 0;

while (compteur26 < exposant225) {
    resultat215 = resultat215 * base225;
    compteur26++;
    console.log(`Étape ${compteur26} : ${base225}^${compteur26} = ${resultat215}`);
}
console.log(`Résultat final : ${base225}^${exposant225} = ${resultat215}`);

console.log(`les fonctions`)


function convertirCelsiusEnFahrenheit(celsius){
  return celsius * 9 / 5 + 32;
}
function convertirFahrenheitEnCelsius(fahrenheit){
    return (fahrenheit - 32) * 9 / 5 + 32;
}
function verifierParite(nombre){

     if ( nombre % 2 === 0){ 
        return "pair";
     } 
     else {
        return "impair";
     }
}
function genererTableMultiplication(nombre){
    for(let i = 0 ; i < 10 ; i++){
    console.log( `${nombre} x ${i} = ${nombre * i}`)
}
}
function jouerFizzBuzz(limite){
    
for(let i = 1 ; i <= limite;i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz")
    }
    else if(i % 3 === 0){
        console.log("fizz")
    }
    else if (i % 5 === 0){
        console.log("Buzz")
    }
    else{
        console.log(i)
    }
    i++;
}
}
function convertirnotes(notes){
    switch (true){
        case (notes >= 16 && notes <= 20 ):
        return"A - excellent";
        case (notes >= 14):
        return "B -Tres Bien"
        case (notes >= 12):
        return "C -bien"
        case (notes >= 10):
        return"D passable"
        case (notes >= 0):
        return"F Insuffisant"
        default:
            return"Note invalide (doit etre entre 0 et 20)";
    }
}
convertirnotes(18)
function lancerMenu(){
let choix
do{
    console.log("=== MA BOITE A OUTILS v2 ===")
    console.log("1. Calculer une moyenne")
    console.log("2. Trouver le maximum")
    console.log("3. Trouver le minimum")
    console.log("4. Convertir une note")
    console.log("5.Tester si un nombre est pair")
    console.log("0. Quitter")

    choix = Number(prompt("votre choix:"))

switch (choix){
    case 1:
        const notes = [12 ,14 ,16 ,18,20];
        console.log(`moyenne de [${notes}] : ${calculermoyenne(notes)}`)
        break;
    case 2:
        const nombre2 = [3,6,8,10,12];
        console.log(`maximum de [${nombre2}]: ${trouvermaximum(nombre2)}`)
        break
    case 3 :
        const nombre3 = [3 ,5 , 10 , 30 , 60]
        console.log(`minimum de [${nombre3}]: ${trouverminimum(nombre3)}`)
        break
    case 4 :
        const note = Number(prompt("Entrez une note (0-20) :"));
        console.log(`Note ${note} → ${convertirnotes(note)}`);
        break;
    case 5:
        const nb = Number(prompt("Entrez un nombre :"));
        console.log(`${nb} est pair ? ${estPair(nb)}`);
        break;
      case 0:
        console.log("Au revoir !");
        break;
      default:
        console.log("Choix invalide, veuillez reessayer.");
}
}while(choix !== 0)
}
console.log("--- Tests convertirNote ---");
console.log(convertirnotes(18));
console.log(convertirnotes(14)); 
console.log(convertirnotes(12));
console.log(convertirnotes(10)); 
console.log(convertirnotes(7)); 

function aide (){
    console.log("=== FONCTIONS DISPONIBLES ===");
    console.log("convertirCelsiusEnFahrenheit(celsius) — Convertit °C en °F");
    console.log ("verifierparite(nombre)-> pair ou impair")
    console.log("genererTableMultiplication(nombre)-> de 1 a 10")
    console.log("jouerFizzBuzz(limite) -> jouer a fizz de 1 a limite")
    console.log("aide() affiche ce menu d aide")
}


function estPair(n) { return n % 2 === 0; }
function valeurAbsolue(n) { return n < 0 ? -n : n; }
function celsiusEnFahrenheit(c) { return c * 9/5 + 32; }
function fahrenheitEnCelsius(f) { return (f - 32) * 5/9; }

const estNegatif = n => n < 0 ;
const carre = n => n* n;
const cube = n => n * n * n;
const pour = (partie, total) => (partie / total) * 100;
const initialiser = prenom => prenom[0].toUpperCase()

console.log("--- Tests fonctions refactorisees ---");
console.log(estPair(3))
console.log(valeurAbsolue(3))
console.log(celsiusEnFahrenheit(23))
console.log(fahrenheitEnCelsius(25))

console.log("--- Tests nouvelles fonctions ---");
console.log(estNegatif(6))
console.log(carre(2))
console.log(cube(6))
console.log(pour(15,60))
console.log(initialiser("clara"))
console.log(initialiser("lucas"))

let joueurs = [
    { nom: "Lucas", points: 80, niveau: 2 },
    { nom: "Clara", points: 150, niveau: 5 },
    { nom: "Emma", points: 200, niveau: 8 },
    { nom: "Hugo", points: 60, niveau: 1 },
    { nom: "Julie", points: 120, niveau: 4 }
];
for(let joui of joueurs){
    
    if (joui.points > 100){
        console.log(joui.nom, joui.points)
    }
    if(joui.niveau >= 5){
        console.log(joui.nom,joui.niveau)
    }

}
function calculerMoyenne(notes) {
  let somme = 0;
  for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
  }
  return somme / notes.length;
}

// AVANT : trouverMaximum avec for classique
function trouverMaximum(nombres) {
  let max = nombres[0];
  for (let i = 1; i < nombres.length; i++) {
    if (nombres[i] > max) {
      max = nombres[i];
    }
  }
  return max;
}

// AVANT : compterOccurrences avec for classique
function compterOccurrences(tableau, valeur) {
  let compteur = 0;
  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] === valeur) {
      compteur++;
    }
  }
  return compteur;
}
const afficherTableauFormate = (tableau, titre) => {
  const largeur = 22;  // Largeur interieure de la boite
  const bordureH = "─".repeat(largeur);

  // Centrer le titre
  const espaces = largeur - titre.length;
  const gauche = Math.floor(espaces / 2);
  const titreCentre = " ".repeat(gauche) + titre + " ".repeat(largeur - gauche - titre.length);

  console.log(`┌${bordureH}┐`);
  console.log(`│${titreCentre}│`);
  console.log(`├${bordureH}┤`);

  // Afficher chaque element avec son numero
  tableau.forEach((element, index) => {
    const ligne = `${index + 1}. ${element}`;
    console.log(`│ ${ligne.padEnd(largeur - 1)}│`);
  });

  console.log(`└${bordureH}┘`);
  console.log(`(${tableau.length} elements)`);
};

// === Tests ===
console.log("--- Tests fonctions refactorisees ---");
console.log(calculerMoyenne([12, 15, 8, 17, 14]));  // → 13.2
console.log(trouverMaximum([3, 7, 2, 9, 1]));       // → 9
console.log(compterOccurrences([1, 2, 3, 2, 1, 2], 2));  // → 3

console.log("\n--- Test afficherTableauFormate ---");
afficherTableauFormate(["HTML", "CSS", "JavaScript"], "Mes competences");
// ┌──────────────────────┐
// │   Mes competences    │
// ├──────────────────────┤
// │ 1. HTML              │
// │ 2. CSS               │
// │ 3. JavaScript        │
// └──────────────────────┘
// (3 elements)

afficherTableauFormate(["Pomme", "Banane", "Cerise", "Kiwi", "Mangue"], "Fruits");


const doublerValeurs = tableau => tableau.map(n => n * 2);


const extraireNoms = personnes => personnes.map(p => `${p.prenom} ${p.nom}`);


const formaterPrix = tableau => tableau.map(p => `${p.toFixed(2)} EUR`);



const garderPositifs = tableau => tableau.filter(n => n > 0);

const filtrerParCritere = (personnes, ageMinimum) => {
  return personnes.filter(p => p.age >= ageMinimum);
};

const nomsDesMajeurs = personnes => personnes
  .filter(p => p.age >= 18)
  .map(p => p.prenom);

  const nombres = [5, -3, 8, -1, 12, 0, -7, 3];
const personnes = [
  { nom: "Dupont", prenom: "Clara", age: 25 },
  { nom: "Martin", prenom: "Lucas", age: 17 },
  { nom: "Durand", prenom: "Emma", age: 30 },
  { nom: "Petit", prenom: "Leo", age: 15 },
  { nom: "Robert", prenom: "Julie", age: 22 }
];
const prixBruts = [9.999, 45.5, 120, 3.1, 79.995];

console.log("--- Tests .map() ---");
console.log(doublerValeurs(nombres));
// → [10, -6, 16, -2, 24, 0, -14, 6]

console.log(extraireNoms(personnes));
// → ["Clara Dupont", "Lucas Martin", "Emma Durand", "Leo Petit", "Julie Robert"]

console.log(formaterPrix(prixBruts));
// → ["10.00 EUR", "45.50 EUR", "120.00 EUR", "3.10 EUR", "80.00 EUR"]

console.log("--- Tests .filter() ---");
console.log(garderPositifs(nombres));
// → [5, 8, 12, 3]

console.log(filtrerParCritere(personnes, 18));
// → [{ nom: "Dupont", ... }, { nom: "Durand", ... }, { nom: "Robert", ... }]

console.log(filtrerParCritere(personnes, 25));
// → [{ nom: "Dupont", ... }, { nom: "Durand", ... }]

console.log("--- Tests chainage ---");
console.log(nomsDesMajeurs(personnes));
// → ["Clara", "Emma", "Julie"]

// Verification : les tableaux originaux n'ont pas change
console.log("--- Verification immutabilite ---");
console.log(nombres);
// → [5, -3, 8, -1, 12, 0, -7, 3] ✅
console.log(personnes[0]);
const equipe = [
  { nom: "Clara", role: "dev", experience: 3 },
  { nom: "Lucas", role: "designer", experience: 1 },
  { nom: "Emma", role: "dev", experience: 5 },
  { nom: "Hugo", role: "chef", experience: 8 }
];

const mesNombres = [5, -3, 12, 0, -7, 8];
const nombresPositifs = [1, 5, 12, 3, 8];

const contacts = [
  { nom: "Alice", email: "alice@mail.com", telephone: "0612345678" },
  { nom: "Bob", email: "", telephone: "0698765432" },
  { nom: "Charlie", email: "charlie@mail.com", telephone: "0611223344" }
];

const trouverParNom = (tableau, nom) => tableau.find(element => element.nom === nom);

// Trouver l'index d'une valeur dans un tableau de nombres
const trouverIndex = (tableau, valeur) => tableau.findIndex(element => element === valeur);

// --- Partie B : Verification ---

// Verifier si un tableau contient au moins un nombre negatif
const contientNegatif = tableau => tableau.some(n => n < 0);

// Verifier si tous les nombres d'un tableau sont positifs
const tousPositifs = tableau => tableau.every(n => n > 0);

// Verifier si tous les contacts ont toutes leurs proprietes remplies
const tousComplets = contacts => contacts.every(
  c => c.nom !== "" && c.email !== "" && c.telephone !== ""
);

// --- Partie C : Tri ---

// Trier un tableau de nombres en croissant ou decroissant (sans modifier l'original)
const trierNombres = (tableau, ordre) => {
  const copie = [...tableau];
  if (ordre === "croissant") {
    return copie.sort((a, b) => a - b);
  } else {
    return copie.sort((a, b) => b - a);
  }
};

// === Tests ===
console.log("--- Tests Recherche ---");
console.log(trouverParNom(equipe, "Emma"));
// → { nom: "Emma", role: "dev", experience: 5 }
console.log(trouverParNom(equipe, "Lea"));
// → undefined
console.log(trouverIndex(mesNombres, 12));  // → 2
console.log(trouverIndex(mesNombres, 99));  // → -1

console.log("--- Tests Verification ---");
console.log(contientNegatif(mesNombres));     // → true
console.log(contientNegatif(nombresPositifs)); // → false
console.log(tousPositifs(nombresPositifs));    // → true
console.log(tousPositifs(mesNombres));         // → false (contient -3, 0, -7)
console.log(tousComplets(contacts));           // → false (Bob n'a pas d'email)

console.log("--- Tests Tri ---");
console.log(trierNombres(mesNombres, "croissant"));
// → [-7, -3, 0, 5, 8, 12]
console.log(trierNombres(mesNombres, "decroissant"));
// → [12, 8, 5, 0, -3, -7]
console.log("Original intact :", mesNombres);

const compterMots = texte => {
  const nettoye = texte.trim();
  if (nettoye.length === 0) {
    return 0;
  }
  const morceaux = nettoye.split(" ");
  let compteur = 0;
  for (let i = 0; i < morceaux.length; i++) {
    if (morceaux[i] !== "") {
      compteur++;
    }
  }
  return compteur;
};

/**
 * Met la premiere lettre de chaque mot en majuscule, le reste en minuscules
 * @param {string} texte — Le texte a capitaliser
 * @return {string} Le texte avec chaque mot capitalise
 */
const capitaliserMots = texte => {
  const mots = texte.split(" ");
  const resultat = [];
  for (let i = 0; i < mots.length; i++) {
    const mot = mots[i];
    if (mot.length === 0) {
      resultat.push(mot);  // Garder les chaines vides (espaces multiples)
    } else {
      const premiere = mot[0].toUpperCase();
      const reste = mot.slice(1).toLowerCase();
      resultat.push(premiere + reste);
    }
  }
  return resultat.join(" ");
};

/**
 * Inverse l'ordre des caracteres d'une chaine
 * @param {string} texte — La chaine a inverser
 * @return {string} La chaine inversee
 */
const inverserChaine = texte => {
  const caracteres = texte.split("");   // ["B", "o", "n", "j", "o", "u", "r"]
  const inverse = [];
  for (let i = caracteres.length - 1; i >= 0; i--) {
    inverse.push(caracteres[i]);
  }
  return inverse.join("");              // "ruojnoB"
};

/**
 * Nettoie un texte : trim, minuscules, espaces multiples → un seul espace
 * @param {string} texte — Le texte a nettoyer
 * @return {string} Le texte nettoye
 */
const nettoyerTexte = texte => {
  const morceaux = texte.trim().toLowerCase().split(" ");
  const motsFiltres = [];
  for (let i = 0; i < morceaux.length; i++) {
    if (morceaux[i] !== "") {
      motsFiltres.push(morceaux[i]);
    }
  }
  return motsFiltres.join(" ");
};

// === Tests ===
console.log("--- Tests compterMots ---");
console.log(compterMots("Bonjour le monde"));       // → 3
console.log(compterMots("  Un   deux   trois  "));  // → 3
console.log(compterMots(""));                        // → 0
console.log(compterMots("Seul"));                    // → 1

console.log("--- Tests capitaliserMots ---");
console.log(capitaliserMots("bonjour le monde"));     // → "Bonjour Le Monde"
console.log(capitaliserMots("jean-pierre DUPONT"));   // → "Jean-pierre Dupont"
console.log(capitaliserMots("javaScript est GENIAL")); // → "Javascript Est Genial"

console.log("--- Tests inverserChaine ---");
console.log(inverserChaine("Bonjour"));  // → "ruojnoB"
console.log(inverserChaine("12345"));    // → "54321"
console.log(inverserChaine("abba"));     // → "abba" (palindrome !)

console.log("--- Tests nettoyerTexte ---");
console.log(nettoyerTexte("  Bonjour   LE   Monde  "));  // → "bonjour le monde"
console.log(nettoyerTexte("  HELLO   world  "));          // → "hello world"

// ============================================
// CARNET DE CONTACTS — TABLEAUX D'OBJETS (Fiche 7)
// ============================================

// --- Donnees de depart ---
const contac = [
  { prenom: "Clara", nom: "Dupont",  telephone: "06 12 34 56 78", email: "clara@email.com",  ville: "Lyon" },
  { prenom: "Lucas", nom: "Bernard", telephone: "06 98 76 54 32", email: "lucas@email.com",  ville: "Paris" },
  { prenom: "Emma",  nom: "Leroy",   telephone: "06 11 22 33 44", email: "emma@email.com",   ville: "Lyon" }
];

// --- Fonction 1 : Ajouter un contact ---
function ajouterContact(prenom, nom, telephone, email, ville) {
  const nouveauContact = {
    prenom: prenom,
    nom: nom,
    telephone: telephone,
    email: email,
    ville: ville
  };
  contacts.push(nouveauContact);
  console.log(`Contact ajoute : ${prenom} ${nom}`);
}

// --- Fonction 2 : Afficher la liste des contacts ---
function afficherContacts() {
  console.log(`=== CARNET DE CONTACTS (${contacts.length} contacts) ===`);
  contacts.forEach((contact, index) => {
    console.log(`${index + 1}. ${contact.prenom} ${contact.nom} — ${contact.ville} — ${contact.telephone}`);
  });
  console.log("========================================");
}

// --- Fonction 3 : Afficher les details d'un contact ---
function afficherDetailsContact(index) {
  if (index < 0 || index >= contacts.length) {
    console.log("Index invalide !");
    return;
  }
  const contact = contacts[index];
  console.log(`--- Fiche contact n°${index + 1} ---`);
  console.log(`Prenom : ${contact.prenom}`);
  console.log(`Nom : ${contact.nom}`);
  console.log(`Telephone : ${contact.telephone}`);
  console.log(`Email : ${contact.email}`);
  console.log(`Ville : ${contact.ville}`);
  console.log("--------------------------");
}

// --- Fonction 4 : Compter les contacts par ville ---
function compterContactsParVille(ville) {
  let compteur = 0;
  contacts.forEach(contact => {
    if (contact.ville === ville) {
      compteur = compteur + 1;
    }
  });
  console.log(`${compteur} contact(s) a ${ville}`);
  return compteur;
}

// === Tests ===
console.log("--- Tests carnet de contacts ---");

// Test affichage initial
afficherContacts();
// → 3 contacts affiches

// Test ajout
ajouterContact("Hugo", "Martin", "06 55 44 33 22", "hugo@email.com", "Bordeaux");
afficherContacts();
// → 4 contacts affiches

// Test details
afficherDetailsContact(0);
// → Fiche complete de Clara

// Test comptage par ville
compterContactsParVille("Lyon");
// → "2 contact(s) a Lyon"
compterContactsParVille("Paris");
// → "1 contact(s) a Paris"
// ============================================
// FONCTIONS ALGORITHMIQUES (Fiche 9)
// ============================================

/**
 * Tri a bulles simplifie
 * Pseudo-code :
 *   Copier le tableau
 *   REPETER (longueur - 1) fois
 *     POUR i DE 0 A (longueur - 2 - tour)
 *       SI copie[i] > copie[i+1] → ECHANGER
 *     FIN POUR
 *   FIN REPETER
 *   RENVOYER copie
 */
function triBullesSimplifie(tableau) {
  if (tableau.length <= 1) return [...tableau];

  const copie = [...tableau];

  for (let tour = 0; tour < copie.length - 1; tour++) {
    for (let i = 0; i < copie.length - 1 - tour; i++) {
      if (copie[i] > copie[i + 1]) {
        const temp = copie[i];
        copie[i] = copie[i + 1];
        copie[i + 1] = temp;
      }
    }
  }

  return copie;
}

/**
 * Recherche du mot le plus long dans une phrase
 * Pseudo-code :
 *   Nettoyer la phrase (trim)
 *   Decouper en mots
 *   candidat ← premier mot
 *   POUR CHAQUE mot
 *     SI mot.length > candidat.length → candidat ← mot
 *   FIN POUR
 *   RENVOYER candidat
 */
function motLePlusLong(phrase) {
  const nettoye = phrase.trim();
  if (nettoye === "") return undefined;

  const mots = nettoye.split(" ").filter(mot => mot !== "");
  let plusLong = mots[0];

  for (const mot of mots) {
    if (mot.length > plusLong.length) {
      plusLong = mot;
    }
  }

  return plusLong;
}

/**
 * Statistiques sur une collection (min, max, moyenne)
 * Pseudo-code :
 *   SI collection vide → RENVOYER null
 *   min ← premiere valeur
 *   max ← premiere valeur
 *   somme ← 0
 *   POUR CHAQUE objet
 *     valeur ← objet[propriete]
 *     SI valeur < min → min ← valeur
 *     SI valeur > max → max ← valeur
 *     somme ← somme + valeur
 *   FIN POUR
 *   moyenne ← somme / nombre d'elements
 *   RENVOYER { min, max, moyenne }
 */
function statistiquesCollection(collection, propriete) {
  if (collection.length === 0) return null;

  let min = collection[0][propriete];
  let max = collection[0][propriete];
  let somme = 0;

  for (const objet of collection) {
    const valeur = objet[propriete];
    if (valeur < min) {
      min = valeur;
    }
    if (valeur > max) {
      max = valeur;
    }
    somme = somme + valeur;
  }

  const moyenne = Math.round((somme / collection.length) * 10) / 10;

  return { min, max, moyenne };
}

/**
 * Suppression des doublons
 * Pseudo-code :
 *   resultat ← tableau vide
 *   POUR CHAQUE element
 *     SI element N'EST PAS dans resultat
 *       AJOUTER element a resultat
 *     FIN SI
 *   FIN POUR
 *   RENVOYER resultat
 */
function supprimerDoublons(tableau) {
  const resultat = [];

  for (const element of tableau) {
    if (!resultat.includes(element)) {
      resultat.push(element);
    }
  }

  return resultat;
}

// === Tests ===
console.log("--- Tests triBullesSimplifie ---");
console.log(triBullesSimplifie([5, 3, 8, 1, 9]));   // → [1, 3, 5, 8, 9]
console.log(triBullesSimplifie([10, -3, 7, 0]));      // → [-3, 0, 7, 10]
console.log(triBullesSimplifie([]));                   // → []

console.log("--- Tests motLePlusLong ---");
console.log(motLePlusLong("Le chat mange une souris"));    // → "souris"
console.log(motLePlusLong("JavaScript est formidable"));   // → "JavaScript" (10 lettres, à égalité avec "formidable" : le premier trouvé est gardé)
console.log(motLePlusLong("Bonjour"));                     // → "Bonjour"

console.log("--- Tests statistiquesCollection ---");
const eleves = [
  { nom: "Clara", note: 16 },
  { nom: "Lucas", note: 12 },
  { nom: "Emma", note: 18 }
];
console.log(statistiquesCollection(eleves, "note"));
// → { min: 12, max: 18, moyenne: 15.3 }
console.log(statistiquesCollection([], "note"));  // → null

console.log("--- Tests supprimerDoublons ---");
console.log(supprimerDoublons([1, 2, 3, 2, 1, 4]));         // → [1, 2, 3, 4]
console.log(supprimerDoublons(["a", "b", "a", "c", "b"]));  // → ["a", "b", "c"]
console.log(supprimerDoublons([]));                           // → []
