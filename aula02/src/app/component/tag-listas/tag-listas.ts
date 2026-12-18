import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tag-listas',
  styleUrl: './tag-listas.css',
  templateUrl: './tag-listas.html',
})
export class TagListas {
/***Variaveis globais/** */
/**string e o padrao que fica entres aspas ou pelica , simples ou dupla/* */

nomevariavelstring: string = "Tony filho"
nomevariavelstring2;

/**nome vRIAVEL NUMBER:  */
vnumero:  number=10


/**bollean */
varboll: boolean=true
varboll1: boolean=false 


  /**construtor */

  constructor(){

  this.nomevariavelstring2='Nuno'

  /**consloe log */

  console.log ("minha variavel sendo inpressa:",this.nomevariavelstring);
  console.log ("minha 2 variavel sendo inpressa:",this.nomevariavelstring2);
  console.log ("minha 3 variavel sendo inpressa:",this.vnumero);
  console.log ("minha 4 variavel sendo inpressa:",this.varboll);
  console.log ("minha 5 variavel sendo inpressa:",this.varboll1);

/**erros */

// this.vnumero= nuno; 
 //this.varboll1=10;

}


}

  
  






