import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  //Contrutor vazio
  constructor(){}
  
  //Variáveis
  public titulo!:String;
  public texto!:String;

  //Implementando o método da interface
  ngOnInit(): void {
    //Atribuindo valores para as variáveis
    this.titulo = "Raquelly"
    this.texto = "Luiza Bileu Soares"
  }

  //Criando outros métodos
  varClicado(): void{
    let nome_desejavel = "raquelly"

    let nome = prompt("Qual o seu nome");

    if (nome?.toLowerCase() == nome_desejavel) {
      alert("É você mesmo")
    } else{
      alert("Sai desconhecido")
    }
  }
}