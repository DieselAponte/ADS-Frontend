import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProgramacionDataService, Requerimiento } from '../servicios/programacion-data.service';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-lista-requerimientos',
  standalone: true,
  imports: [MatCardModule, MatTableModule, MatButtonModule],
  templateUrl: './lista-requerimientos.page.html',
  styleUrls: ['./lista-requerimientos.page.css'],
})
export class ListaRequerimientosPage {
  displayedColumns = ['id_req', 'id_usr', 'id_dep', 'fecha', 'descripcion', 'prioridad', 'status_req', 'acciones'];

  pendientes: Requerimiento[] = [];
  atendidos: Requerimiento[] = [];

  constructor(private data: ProgramacionDataService, private router: Router) {
    const all = this.data.getRequerimientos();
    this.pendientes = all.filter((r) => r.status_req === 'pendiente');
    this.atendidos = all.filter((r) => r.status_req !== 'pendiente');
    this.data.requerimientos$.subscribe((list) => {
      this.pendientes = list.filter((r) => r.status_req === 'pendiente');
      this.atendidos = list.filter((r) => r.status_req !== 'pendiente');
    });
  }

  verDetalle(id: string) {
    this.router.navigate(['/programacion/detalle-requerimiento', id]);
  }
}
