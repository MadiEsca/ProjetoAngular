import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-jogos',
  templateUrl: './jogos.html',
  styleUrl: './jogos.css',
  imports: [
    FormsModule
  ]
})
export class Jogos {
  titulo: String = "Esse é meu título";
  subtitulo: String = "Esse é meu subtítulo";
  valorInput: String = "Isso é um input";

  corTexto:String = "white";
  VarAlterarCorTexto:boolean = false;

  varAlterarCorFundo: boolean = false;

  mostrarValor(): void {
    console.log(this.valorInput);
  }

  alterarCor(): void {
    console.log(`
      Cores alteradas:
      Cor do texto: ${this.corTexto}
      As cores foram alteradas?: ${this.varAlterarCorFundo ? "não" : "sim"}
    `);
    
    //Lógica para definir se vai ocorrer a alteração ou não | true ou false
    this.varAlterarCorFundo = !this.varAlterarCorFundo; //Retorna o valor contrário ao valor atual
    
    //Lógica que faz com que a cor do texto seja alterada ou não | Utiliza o Style Binding
    this.VarAlterarCorTexto = !this.VarAlterarCorTexto;
    this.corTexto = this.VarAlterarCorTexto ? "black" : "white";

  }
}