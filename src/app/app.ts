import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';
import { NgClass } from "@angular/common";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, RouterLink, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('landingPageAngular');
  public menuOption:string = '';

  constructor(){}

  onOption(menuOption:string){
    this.menuOption = menuOption;
  }
}
