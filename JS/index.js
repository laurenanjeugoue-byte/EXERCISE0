let nom="Laurena Njeugoue";
let age=32;
let estmajeur=true
let estunefille= true;
//console.log(`je suis ${nom},j'ai ${age} et je suis une fille ${estunefille}`);
if(age>=21){
    estmajeur=true
    console.log(estmajeur);
}
else{
    estmajeur=false
    console.log(estmajeur);
}

let nombre=15;
if(nombre%2===0){
    console.log("estpaire");
}
else{
    console.log("estimpaire");
}
function MessageAccueil(){
    console.log("je suis une fonction")
}
MessageAccueil()

function Salutation(nom){
    console.log("Bonjour" +nom)
}
Salutation("laurena")
let a= prompt("entrez la premiere valeur");
  console.log(typeof a)
let val1=Number(a);
  console.log(typeof val1);
let b=prompt("entrez la deuxieme valeur");
  console.log(typeof b);
let val2=parseInt(b)
  console.log(typeof val2);


  function addition(nombre1,nombre2){
    addition=parseInt(val1)+parseInt(val2);
    console.log("l'addition de mes deux nombres est"+addition);
  }
  addition(val1,val2)
  function soustraction(nbr1,nbr2){
  console.log("la soustraction", nbr1 - nbr2);
  }
  soustraction(val1,val2)


  let fruits=["ananas","banane","orange"];
  let tab=["texte","42","true","23"];
  for (let i=0;i<tab.length;i++){
    console.log(tab[i]);

  }

  let etudiant={
    nom:"Laurena",
    age:18,
    competences:{Dev:"HTML",
        cuisine:"specialite riz saute"
    }
  }
  etudiant.age
    console.log(etudiant.age)
  etudiant.competences.cuisine
    console.log(etudiant.competences.cuisine)