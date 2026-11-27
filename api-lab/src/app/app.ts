import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
// La radice fornisce navbar condivisa e outlet della pagina selezionata.
@Component({selector:'app-root',imports:[RouterOutlet,RouterLink,RouterLinkActive],templateUrl:'./app.html',styleUrl:'./app.css'})
export class App { protected readonly title = signal('api-lab'); }