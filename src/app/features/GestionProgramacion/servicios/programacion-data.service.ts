import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Requerimiento {
  id_req: string;
  id_usr: string;
  id_dep: string;
  fecha: string; // dd/mm/yyyy
  descripcion: string;
  prioridad: 'ALTA' | 'MEDIA' | 'BAJA';
  status_req: 'pendiente' | 'atendido' | 'cancelado';
  productos: ProductoRequerido[];
}

export interface ProductoRequerido {
  id_producto: string;
  nombre: string;
  cantidad: number;
  proveedorSeleccionado?: string; // id del proveedor/punto de venta
}

export interface StockPuntoVenta {
  id_puntoVenta: string;
  nombre_puntoventa: string;
  id_producto: string;
  nombre_producto: string;
  stock_prod: number;
}

@Injectable({ providedIn: 'root' })
export class ProgramacionDataService {
  private readonly requerimientosSubject = new BehaviorSubject<Requerimiento[]>([
    {
      id_req: 'REQ01',
      id_usr: 'U001',
      id_dep: 'D001',
      fecha: '20/10/2024',
      descripcion: 'Necesito 50 unidades',
      prioridad: 'ALTA',
      status_req: 'pendiente',
      productos: [
        { id_producto: 'P001', nombre: 'Aspirina', cantidad: 150 },
        { id_producto: 'P002', nombre: 'Paracetamol', cantidad: 80 },
      ],
    },
    {
      id_req: 'REQ02',
      id_usr: 'U002',
      id_dep: 'D002',
      fecha: '22/10/2024',
      descripcion: 'Requerimiento de prueba',
      prioridad: 'MEDIA',
      status_req: 'atendido',
      productos: [
        { id_producto: 'P003', nombre: 'Ibuprofeno', cantidad: 60 },
      ],
    },
  ]);

  readonly requerimientos$ = this.requerimientosSubject.asObservable();

  getRequerimientos(): Requerimiento[] {
    return this.requerimientosSubject.value;
  }

  getRequerimientoById(id: string): Requerimiento | undefined {
    return this.getRequerimientos().find((r) => r.id_req === id);
  }

  markProductoProveedor(idReq: string, idProducto: string, proveedorId: string) {
    const reqs = this.getRequerimientos().map((r) => {
      if (r.id_req !== idReq) return r;
      return {
        ...r,
        productos: r.productos.map((p) =>
          p.id_producto === idProducto ? { ...p, proveedorSeleccionado: proveedorId } : p
        ),
      };
    });
    this.requerimientosSubject.next(reqs);
  }

  areAllProductosSelected(idReq: string): boolean {
    const r = this.getRequerimientoById(idReq);
    if (!r) return false;
    return r.productos.every((p) => !!p.proveedorSeleccionado);
  }

  finalizeRequerimiento(idReq: string, accion: 'cancelar' | 'aceptar') {
    const reqs = this.getRequerimientos().map((r) => {
      if (r.id_req !== idReq) return r;
      // Según descripción, ambos botones resultan en 'Cancelado'.
      const status: Requerimiento['status_req'] = accion === 'aceptar' ? 'cancelado' : 'cancelado';
      return { ...r, status_req: status };
    });
    this.requerimientosSubject.next(reqs);
  }

  getStockByProducto(productoId: string): StockPuntoVenta[] {
    // Mock de stock
    const nombre =
      productoId === 'P001' ? 'Aspirina' : productoId === 'P002' ? 'Paracetamol' : 'Producto';
    return [
      { id_puntoVenta: 'PV_001', nombre_puntoventa: 'PuntoVenta_A', id_producto: productoId, nombre_producto: nombre, stock_prod: 120 },
      { id_puntoVenta: 'PV_002', nombre_puntoventa: 'PuntoVenta_B', id_producto: productoId, nombre_producto: nombre, stock_prod: 60 },
      { id_puntoVenta: 'PV_003', nombre_puntoventa: 'PuntoVenta_C', id_producto: productoId, nombre_producto: nombre, stock_prod: 200 },
    ];
  }
}
