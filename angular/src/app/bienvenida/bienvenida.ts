//#region Imports
import { Component } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
//#endregion

@Component({
  selector: 'app-bienvenida',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-title>{{ nombreMarca }}</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding">
      <section class="bienvenida">
        <h1>{{ nombreMarca }}</h1>
        <p>App móvil en preparación.</p>
      </section>
    </ion-content>
  `,
  styles: [
    `
      .bienvenida {
        max-width: 40rem;
        margin: 2rem auto;
        text-align: center;
      }

      .bienvenida h1 {
        margin: 0 0 0.75rem;
        font-size: clamp(1.75rem, 5vw, 2.5rem);
        font-weight: 400;
        letter-spacing: -0.02em;
        color: var(--mm-texto);
      }

      .bienvenida p {
        margin: 0;
        color: var(--mm-medium);
      }
    `,
  ],
})
export class Bienvenida {
  //#region Variables
  readonly nombreMarca = 'mm-mantenimiento';
  //#endregion
}
