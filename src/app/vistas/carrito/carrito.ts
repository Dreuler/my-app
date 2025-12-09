import { Component, OnInit } from '@angular/core';
import { Cart } from '../../services/cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './Carrito.html',
  styleUrl: './Carrito.css',
})
export class Carrito implements OnInit {

  items: any[] = [];
  total: number = 0;

  constructor(private cartService: Cart) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(data => {
      this.items = data;
      this.calcularTotal();
    });
  }

  eliminar(id: number) {
    this.cartService.removeById(id);
  }

  calcularTotal() {
    this.total = this.items.reduce((sum, item) => sum + item.precio, 0);
  }

  comprar() {
    alert("Procesando tu compra...");
  }
}
