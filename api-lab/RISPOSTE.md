# Risposte alle domande

1. `provideHttpClient()` configura e rende iniettabile HttpClient; si registra nei provider di `src/app/app.config.ts`.
2. La risposta è asincrona e il tipo `Observable<CatFact>` descrive i campi. La richiesta parte quando si chiama `subscribe()`.
3. I tre signal rappresentano valori che cambiano nel tempo; Angular aggiorna la vista quando cambiano. Proprietà semplici possono lasciare il template non aggiornato dopo una risposta asincrona.
4. CatFact usa GET; la risposta online attesa è 200 con `application/json`. Durata e dettagli effettivi si leggono nel pannello Network del proprio browser, perché variano. Offline dà stato 0: nessuna risposta HTTP è arrivata al browser.
5. Il file standard è usato da `ng build`; `ng serve` sostituisce il file con `environment.development.ts`, come configurato in angular.json.
6. I due file reali possono contenere la chiave e sono ignorati da Git. L'esempio contiene solo DEMO_KEY ed è committabile. Chi clona copia l'esempio in entrambi i file reali e inserisce la propria chiave.
7. `HttpParams` compone e codifica la query string. È immutabile: `set()` restituisce una nuova istanza, quindi va riassegnata a params.
8. 0: assenza di risposta/rete; 400: data non valida; 403: chiave non valida; 404: contenuto non trovato; 429: limite richieste superato.
9. A scuola più computer condividono l'IP pubblico e consumano la quota ridotta di DEMO_KEY, quindi si esaurisce presto.
10. Sì, chi usa il frontend può vedere la chiave in Network. Gitignore evita di inserirla nei commit, ma non la rende segreta durante l'uso. Se deve essere segreta, un backend deve custodirla e inoltrare la richiesta.

## Prova autonoma livello 1

Aggiunta la pagina Citazioni in navbar: `QuoteService` chiama DummyJSON e il componente mostra citazione, autore, caricamento ed errori, con pulsante per caricarne un'altra.
