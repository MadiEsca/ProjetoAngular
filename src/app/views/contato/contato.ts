import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms'

@Component({
  selector: 'app-contato',
  imports: [FormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato implements OnInit{
  //Criando as variáveis
  public titulo!:String;
  public texto!:String;
  public tituloDestaque!:String;
  public textoDestaque!:String;

  ngOnInit(): void {
    this.titulo! = "Formulario dos D"
    this.texto! = "Preenche essa carniça direito menó"
    this.tituloDestaque! = "Valendo 10 mil"
    this.textoDestaque! ="Pode confiar 100%, site muito seguro"
  }

  aoEnviar(form: NgForm){
    let dados = `
    Nome: ${form.value.nome}
    Email: ${form.value.email}
    Senha: ${form.value.senha}`

    console.log(dados)
  }
}