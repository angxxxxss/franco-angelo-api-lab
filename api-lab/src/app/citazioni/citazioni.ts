import { Component, inject, signal } from '@angular/core';
import { Quote, QuoteService } from '../services/quote-service';
// Terza pagina della prova autonoma, con gli stessi tre stati asincroni dei Gatti.
@Component({selector:'app-citazioni',imports:[],templateUrl:'./citazioni.html',styleUrl:'./citazioni.css'})
export class Citazioni {
 private readonly service=inject(QuoteService); readonly citazione=signal<Quote|null>(null); readonly loading=signal(false); readonly errore=signal<string|null>(null);
 constructor(){this.nuovaCitazione();}
 nuovaCitazione():void{this.loading.set(true);this.errore.set(null);this.service.getQuote().subscribe({next:d=>{this.citazione.set(d);this.loading.set(false);},error:(e:Error)=>{this.errore.set('Impossibile caricare la citazione: '+e.message);this.loading.set(false);}});}
}