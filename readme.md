# J'ai encore fait des erreurs ! 
Dans le code javascript de ce slider , il ya 7 erreurs, peux tu m'aider à les retrouver ? 

je n'ai fait qu'une fonction qui permet de passer a la slide suivante, comme ca ne marchait pas , j'ai préféré t'attendre pour construire la fonction qui permet d'aller à la slide précédente . 

## Comment marche ce slider :
le html propose une structure avec un slider-container qui  contient 2 parties :
- le slider lui meme avec les slides dedans 
- la partie navigation avec les fleches cliquables

En css , toutes les slides sont passées en position absolute , (et le slider en position relative), pour pouvoir les afficher les unes par dessus les autres

Puis l'opacité de toutes les slides est passée a 0 SAUF pour la slide courrante (celle qui est affichée) 
Une slide visible aura donc la classe CSS : slide-active , la transition entre 2 slides sera donc un fondu, une transition par l'opacité. 
