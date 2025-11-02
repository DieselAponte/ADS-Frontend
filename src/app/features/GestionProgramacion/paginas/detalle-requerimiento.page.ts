import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProgramacionDataService, Requerimiento } from '../servicios/programacion-data.service';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-detalle-requerimiento',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule],
  templateUrl: './detalle-requerimiento.page.html',
  styleUrls: ['./detalle-requerimiento.page.css'],
})
export class DetalleRequerimientoPage {
  req: Requerimiento | undefined;

  displayedColumns = ['id_producto', 'nombre', 'cantidad', 'proveedor', 'acciones'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private data: ProgramacionDataService
  ) {
    const id = this.route.snapshot.paramMap.get('id') as string;
    this.req = this.data.getRequerimientoById(id);
  }

  verStock(idProducto: string) {
    this.router.navigate(['/programacion/disponibilidad-producto', idProducto], {
      queryParams: { req: this.req?.id_req },
    });
  }

  allSelected(): boolean {
    return this.req ? this.data.areAllProductosSelected(this.req.id_req) : false;
  }

  cancelar() {
    if (!this.req) return;
    this.data.finalizeRequerimiento(this.req.id_req, 'cancelar');
    this.router.navigate(['/programacion/lista-requerimientos']);
  }

  aceptar() {
    if (!this.req) return;
    this.data.finalizeRequerimiento(this.req.id_req, 'aceptar');
    this.router.navigate(['/programacion/lista-requerimientos']);
  }
}
