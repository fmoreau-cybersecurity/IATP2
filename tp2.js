const input1 = document.createElement('input');
const input2 = document.createElement('input');
const bouton1 = document.createElement('button');
  input1.id = 'monInput1';
input2.id = 'monInput2';

  // Ajoute les éléments au body
  document.body.appendChild(input1);
  document.body.appendChild(input2);
  document.body.appendChild(bouton1);

//ajout de l'évènement clic pour capter le moment ou le user valide le formulaire 

  bouton1.onclick = () => {
    const valeur1 = Number(input1.value);
    const valeur2 = Number(input2.value);
    var somme = valeur1 + valeur2;
    console.log("Valeur 1 entrée :", valeur1);
    console.log("Valeur 2 entrée :", valeur2);
    console.log("Somme des valeurs :", somme);
  };