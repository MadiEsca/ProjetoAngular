import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from "@angular/material/toolbar";
import { Header } from "./views/header/header";
import { Footer } from "./views/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('site');
}
