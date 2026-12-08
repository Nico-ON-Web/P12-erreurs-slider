/**
 * erreurs : 
 *      ligne 2 toutes les slide , sleecteur css .slide : 2ereurs
 *      ligne 16 : click
 *      ligne 24 role de la fonction next
 *      ligne 29 remove ne prend que le nom de la classe
 *      ligne 32 : 2 erreur le === et la derniere position (slides.length -1)
 * 
 */

// j'ai besoin de recuperer TOUTES les slides
let slides = document.querySelectorAll(".slide")
// j'aurais aussi besoin des 2 boutons fleche de gauche et fleche de droite
let prevButton = document.querySelector(".slider-prev")
let nextButton = document.querySelector(".slider-next")

//j'ai besoin à tout moment de savoir quelle est la slide courrante : celle qui est acutellement affichée
// // au depart la slide courrante est a la position 0 dans mon tableau de slides
let current = 0




// lorsque je clique sur la fleche droite : 
    // je vais a la slide suivante et comme c'est du code qui me parait complexe je vais faire une fonction qui fait que ca
nextButton.addEventListener("click",next)

    
// lorsque je clique sur la fleche de gauche : 
    // je vais a la slide precedente et comme au dessus j'en fait une fonction speciale

    

// role : affiche en console la slide suivante
// parametres : aucun
// retour : aucun
function next(){
    console.log("j'affiche la suivante")
    // je masque la slide deja affichée : 
    document.querySelector(".slide-active").classList.remove("slide-active")
    // 2 cas possibles : si je suis à la fin des slides, (a la derniere position possible dans le tableau de slides)
    if(current == slides.length-1){
         // je recommence au début 
        current = 0
    }else{
        // sinon : je vais a la slide suivante (afficher une slide c'est lui donner la classe css slide-active)
        current++
    }
  
   
    // j'affiche la nouvelle slide : celle a la nouvelle position courrante
    slides[current].classList.add("slide-active")
    
}    


// COOL ! si tu as reussi a faire marcher le slider pour aller vers l'avant a toide jouer pour ecrire le bout de code qui permet d'aller en arriere ! 



    // 2 cas possibles : si je suis au debut du tableau : 
        //j'affiche la derniere slide
    // sinon je vais a la slide précédente 