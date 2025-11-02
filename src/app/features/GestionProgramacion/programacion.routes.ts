import { Routes } from '@angular/router';
import { ListaRequerimientosPage } from './paginas/lista-requerimientos.page';
import { DetalleRequerimientoPage } from './paginas/detalle-requerimiento.page';
import { DisponibilidadProductoPage } from './paginas/disponibilidad-producto.page';

export const PROGRAMACION_ROUTES: Routes = [
  { path: '', redirectTo: 'lista-requerimientos', pathMatch: 'full' },
  { path: 'lista-requerimientos', component: ListaRequerimientosPage },
  { path: 'detalle-requerimiento/:id', component: DetalleRequerimientoPage },
  { path: 'disponibilidad-producto/:productoId', component: DisponibilidadProductoPage },
];
