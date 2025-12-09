import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-pago',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pago.html',
  styleUrls: ['./pago.css'],
})
export class PagoComponent {
  nombre = '';
  tarjeta = '';
  direccion = '';

  pagar() {
    alert('Pago procesado con éxito');
  }
}
