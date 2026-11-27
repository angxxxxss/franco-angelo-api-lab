import { Component, inject, signal } from '@angular/core';
import { CatFact, CatService } from '../services/cat-service';
// Segnali per dato, caricamento ed errore: la vista segue le risposte asincrone.
@Component({selector:'app-gatti',imports:[],templateUrl:'./gatti.html',styleUrl:'./gatti.css'})
export class Gatti {
 private readonly service=inject(CatService); readonly fatto=signal<CatFact|null>(null); readonly loading=signal(false); readonly errore=signal<string|null>(null);
 constructor(){this.nuovoFatto();}
 nuovoFatto():void{this.loading.set(true);this.errore.set(null);this.service.getFact().subscribe({next:d=>{this.fatto.set(d);this.loading.set(false);},error:(e:Error)=>{this.errore.set('Impossibile caricare il fatto: '+e.message);this.loading.set(false);}});}
}