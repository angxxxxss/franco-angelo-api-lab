import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
// Forma della citazione casuale fornita da DummyJSON.
export interface Quote { id:number; quote:string; author:string; }
// Servizio per la prova autonoma livello 1.
@Injectable({providedIn:'root'})
export class QuoteService { private readonly http=inject(HttpClient); getQuote():Observable<Quote>{return this.http.get<Quote>('https://dummyjson.com/quotes/random');} }