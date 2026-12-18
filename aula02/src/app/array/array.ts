import { Component } from '@angular/core';

//***criando  nosso type, tem a mesma funcao da interface */

type aluno = {
  id: number;
  nome: string;
  endereco: string;
  curso: string;
  aprovacao: boolean;
  ucs: string[];
};
@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  numero: number = 40;
  /**queremos o predio */
  numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1000];

  /**var de string */
  localstring: any;
  string = 'marisA';
  /**QUEREMOS O PREDIO STRING*/
  localstrings: string[] = ['maiza', 'robreta', 'carlos'];

  /**variavel do tipo objecto usamos a palavra NEW*/
  lucas:aluno={id:1000,nome:"lucas",endereco:"madeira",curso:"tecnicoinformatica",aprovacao:true,ucs:["uc2321","uc2511","uc23232"]
  };

  //**variavel do tipo objeto
    /**variavel do tipo objecto usamos a palavra NEW*/
  luciana:aluno={id:1000,nome:"luciana",endereco:"madeira",curso:"tecnicoinformatica",aprovacao:true,ucs:["uc2321","uc2511","uc23232"]
  };
  
//array (erronomante Nossa lista
alunos:aluno[]=[{id:1000,nome:"luciana",endereco:"madeira",curso:"tecnicoinformatica",aprovacao:true,ucs:["uc2321","uc2511","uc23232"]}]


  constructor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[9]);
    //console.log(this.numeros[10]);nao tem no array
    //**criamos uma variavel local "i" e fazemos a comparaçao dela com outro numero e depois o incremento*/
    for (let i = 0; i < this.numeros.length; i++) {
      const element = this.numeros[i];
      console.log('meu indice, ou meu andar: ', i, 'meu predio de numeros: ', element);

      console.log('******');
      console.log(this.localstrings[7]);
    }
  }
}
