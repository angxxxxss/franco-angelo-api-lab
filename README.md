# franco-angelo-api-lab

Laboratorio Angular su API di gatti, foto NASA e citazioni. Il progetto si trova in `api-lab/`.

## Avvio

Con Node.js 24 e Angular CLI 22, entra in `api-lab` ed esegui:

```bash
npm install
cp src/environments/environment.example.ts src/environments/environment.ts
cp src/environments/environment.example.ts src/environments/environment.development.ts
# Inserisci la tua chiave personale NASA nei due file environment locali
npm start
```

Genera una chiave da [api.nasa.gov](https://api.nasa.gov). Non committare mai i due file environment: sono esclusi da Git. DEMO_KEY ha una quota ridotta.

Le cartelle `src/app/gatti`, `nasa` e `citazioni` contengono le pagine; i servizi HTTP sono in `src/app/services`. Le risposte alle domande del laboratorio sono in `api-lab/RISPOSTE.md`.
