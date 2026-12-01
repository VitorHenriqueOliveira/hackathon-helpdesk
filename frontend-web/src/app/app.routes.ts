import { Routes } from '@angular/router';
import { NovoChamadoComponent } from './pages/novo-chamado/novo-chamado.component';

export const routes: Routes = [
  { path: '', redirectTo: 'chamados/novo', pathMatch: 'full' },
  { path: 'chamados/novo', component: NovoChamadoComponent }
];
