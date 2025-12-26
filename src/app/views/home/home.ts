import { Component, OnInit } from '@angular/core';
import { Header } from "../header/header";

@Component({
  selector: 'app-home',
  imports: [Header],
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
}