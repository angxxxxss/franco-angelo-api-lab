import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Apod, NasaService } from '../services/nasa-service';
// Gestisce caricamento APOD, scelta data e messaggi comprensibili per gli errori HTTP.
@Component({selector:'app-nasa',imports:[],templateUrl:'./nasa.html',styleUrl:'./nasa.css'})
export class Nasa {
 private readonly service=inject(NasaService); readonly apod=signal<Apod|null>(null); readonly loading=signal(false); readonly errore=signal<string|null>(null); readonly oggi=new Date().toISOString().slice(0,10);
 constructor(){this.carica();}
 carica(data?:string):void{this.loading.set(true);this.errore.set(null);this.service.getApod(data).subscribe({next:d=>{this.apod.set(d);this.loading.set(false);},error:(e:HttpErrorResponse)=>{this.errore.set(this.messaggioErrore(e));this.loading.set(false);}});}
 private messaggioErrore(e:HttpErrorResponse):string{switch(e.status){case 0:return 'Nessuna risposta dal server: controlla la connessione.';case 400:return 'Data non valida: scegli un giorno tra il 16 giugno 1995 e oggi.';case 403:return 'Chiave API non valida: controlla nasaKey nei file di environment.';case 404:return 'Nessuna foto per questa data: forse non è ancora stata pubblicata.';case 429:return 'Troppe richieste: limite della chiave superato. Riprova più tardi.';default:return `Errore ${e.status}: ${e.message}`;}}
}