import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProgramacionDataService, StockPuntoVenta } from '../servicios/programacion-data.service';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-disponibilidad-producto',
  standalone: true,
  imports: [MatCardModule, MatTableModule, MatButtonModule],
  templateUrl: './disponibilidad-producto.page.html',
  styleUrls: ['./disponibilidad-producto.page.css'],
})
export class DisponibilidadProductoPage {
  productoId!: string;
  reqId!: string;
  stock: StockPuntoVenta[] = [];

  displayedColumns = [
    'id_puntoVenta',
    'nombre_puntoventa',
    'id_producto',
    'nombre_producto',
    'stock_prod',
    'acciones',
  ];

  constructor(private route: ActivatedRoute, private router: Router, private data: ProgramacionDataService) {
    this.productoId = this.route.snapshot.paramMap.get('productoId') as string;
    this.reqId = String(this.route.snapshot.queryParamMap.get('req'));
    this.stock = this.data.getStockByProducto(this.productoId);
  }

  volver() {
    this.router.navigate(['/programacion/detalle-requerimiento', this.reqId]);
  }

  seleccionarProveedor(proveedorId: string) {
    this.data.markProductoProveedor(this.reqId, this.productoId, proveedorId);
    this.volver();
  }
}
