import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
// Tipizza i due campi JSON restituiti dall'API dei gatti.
export interface CatFact { fact: string; length: number; }
// Centralizza la chiamata HTTP affinché il componente non conosca l'endpoint.
@Injectable({providedIn:'root'})
export class CatService { private readonly http=inject(HttpClient); getFact():Observable<CatFact>{return this.http.get<CatFact>('https://catfact.ninja/fact');} }