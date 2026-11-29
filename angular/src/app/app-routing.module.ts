//#region Imports
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
//#endregion

//#region Constants
const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./bienvenida/bienvenida').then((m) => m.Bienvenida),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
//#endregion

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
