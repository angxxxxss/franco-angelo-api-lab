import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
// Avvia l'app standalone con routing e HttpClient già configurati.
bootstrapApplication(App, appConfig).catch((err: unknown) => console.error(err));