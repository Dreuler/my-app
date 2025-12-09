import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Nuevo {

  carrito:any[] = [];

  agregarProducto(producto:any) {
    this.carrito.push(producto);
    console.log("Carrito:", this.carrito);
  }

  obtenerCarrito() {
    return this.carrito;
  }
}
