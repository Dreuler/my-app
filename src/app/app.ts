import { Component, signal, } from '@angular/core';
import { Routes, RouterOutlet, } from '@angular/router';
import { routesComponents } from './app.routes.js';
import { Carrito } from './vistas/carrito/carrito.js';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, 
    routesComponents],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}

