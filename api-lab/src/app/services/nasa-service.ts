import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
// Sottoinsieme della risposta APOD utilizzato dall'interfaccia.
export interface Apod { title:string; explanation:string; url:string; date:string; media_type:string; }
// Costruisce la query NASA includendo chiave e, se scelta, data.
@Injectable({providedIn:'root'})
export class NasaService {
 private readonly http=inject(HttpClient);
 getApod(data?:string):Observable<Apod>{let params=new HttpParams().set('api_key',environment.nasaKey);if(data){/* HttpParams è immutabile: assegna la nuova istanza restituita da set. */params=params.set('date',data);}return this.http.get<Apod>('https://api.nasa.gov/planetary/apod',{params});}
}