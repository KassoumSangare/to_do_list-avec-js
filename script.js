let addButton = document.querySelector('.btn_addToDo');
let addInput = document.querySelector('#fiel');
let toDoContainer = document.querySelector('.toDoContainer');

// Cette action se declanche une fois que l'utisateur click sur +
addButton.onclick = function(){

    // vérifier que le contenu du input n'est pas vide
    if(addInput.value != ''){
        // on crée un paragraphe
        var paragraphe = document.createElement('p')
         // on ajoute ce contenu à au paragraphe
    paragraphe.textContent = addInput.value;
    
    // Ajouter un style au paragraphe
    paragraphe.classList.toggle('event')
    // on ajoute ce paragraphe à la list
    toDoContainer.appendChild(paragraphe)

    // vider le champ ajouter une tache après ajout
    addInput.value = "";
    }
   


    // barré la tache quand click dessus
  paragraphe.addEventListener('click',()=>{
      paragraphe.classList.toggle('done');

  })

//   supprimer la tâche quand on double click dessus

paragraphe.addEventListener('dblclick',()=>{
         paragraphe.remove();
})
}