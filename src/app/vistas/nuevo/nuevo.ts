import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import  {FormsModule} from '@angular/forms'
import { FilterPipe } from '../../pipes/filter.pipe';
import { Router } from '@angular/router';
import { Cart } from '../../services/cart';
import { Carrito } from '../carrito/carrito';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-nuevo',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe, Carrito, ],
  templateUrl: './nuevo.html',
  styleUrls: ['./nuevo.css'],
  
})

export class NuevoComponent {
   
  constructor(public cart: Cart) {}

  agregarAlCarrito(item: any) {
    this.cart.add(item);
  }
  
  searchTerm = '';
  productos = [/* tus producto*/
  { nombre: 'Arroz', 
    descripcion: 'Arroz de 1kg', 
    precio: 3.5 ,
    Categoria:'Granos',
    imagenUrl: 
    'https://i.pinimg.com/736x/38/89/87/388987cdcb2cfa8b365a13c82c3c67d7.jpg'
  },

  { nombre: 'Azúcar',
      descripcion: 'Azúcar de 1kg', 
      precio: 2.8 ,
      imageUrl:
      'https://i.pinimg.com/736x/a2/2d/20/a22d2061b4ec19a2bf24f31b99f86255.jpg'
  },

 {nombre :'Coca-Cola',
    descripcion:'1 Litro',
    precio: 1.50,
    imageUrl: 
    'https://sietedias.elipsys.ec/web/image/product.template/25049/image'
  },

  {nombre : 'Aceite Oliva ',
    descripcion:'500ml',
    precio: 3,
    imageUrl:'https://i.pinimg.com/1200x/03/8e/9f/038e9f5bf7a8c1e7060db614dc7122d3.jpg'

  },
  {nombre : 'Peluche de Ado',
    descripcion:'Cantante ado ',
    precio:10,
    imageUrl:'https://i.pinimg.com/736x/42/be/11/42be117882d4cf5f8158d84ff80ce203.jpg'

  },
  {nombre : 'Atun',
    descripcion:'En agua',
    precio:0.95,
    imageUrl:'https://i.pinimg.com/736x/d0/30/c9/d030c91c90f22bdf8b3af8418140b13b.jpg'

  },

  {nombre : 'Chocolate',
    descripcion:'Barra de MrBeast - Mantequilla de Mani',
    precio:4,
    imageUrl:'https://i0.wp.com/www.baratazo.com/baratazo/wp-content/uploads/2024/12/feastables-peanut-butter-crunch-4.webp?resize=800%2C800&ssl=1'

  },

  {nombre : 'Galleta Oreo',
    descripcion:'Sabor Original',
    precio:3.50,
    imageUrl:'https://i.pinimg.com/1200x/d7/f5/dc/d7f5dce643e74d2065b9d86914292f91.jpg'

  },

  {nombre : 'Salsa de Tomate',
    descripcion:'Ligt',
    precio:2.30,
    imageUrl:'https://i.pinimg.com/736x/42/f8/00/42f8009823c405b54ecc0760500df4c1.jpg'

  },

  {nombre : 'Pan de Hamburguesa',
    descripcion:'Marca Bimbo',
    precio:2.40,
    imageUrl:'https://i.pinimg.com/1200x/a3/86/34/a3863450c7efbda1aa83a98b81f30757.jpg'

  },

  {nombre : 'Pan de Hot-Dogs',
    descripcion:'Marca Bimbo',
    precio:1.80,
    imageUrl:'https://i.pinimg.com/1200x/3b/22/2c/3b222cbde21e1d98e0fcad70c6886b40.jpg'

  },

  {nombre : 'Cereal de Chocolate',
    descripcion:'Cereal de Bolas de Trigo sabor Chocolate Nesquik',
    precio:4.30,
    imageUrl:'https://i.pinimg.com/736x/a3/2e/52/a32e5295157acdde14be018d24fc9058.jpg'

  },

  {nombre : 'Cereal de Oreo',
    descripcion:'Original de Oreo sabor a Galletas',
    precio:8.00,
    imageUrl:'https://i.pinimg.com/736x/18/7f/3a/187f3a6a23c527e3357fd41527be3fd6.jpg'

  },

  {nombre : 'Leche Entera',
    descripcion:'Pura Leche',
    precio:1.00,
    imageUrl:'https://i.pinimg.com/1200x/1d/f8/bd/1df8bded115b361bd7f4d9505b5d7a39.jpg'

  },

  {nombre : 'PediaSure',
    descripcion:'Sabor Vainilla',
    precio:11.00,
    imageUrl:'https://i.pinimg.com/1200x/63/64/47/6364472387150a8845d7c8d3b2de11f7.jpg'

  },

  {nombre : 'Condon',
    descripcion:'Latex',
    precio:5.00,
    imageUrl:'https://i.pinimg.com/736x/6b/e9/27/6be927f296f6726f316aac8a91932f84.jpg'

  },

  {nombre : 'Papel Higienico',
    descripcion:'12 Rollos',
    precio:8.00,
    imageUrl:'https://i.pinimg.com/736x/c2/6b/eb/c26bebf9b7b54b3340cead0d23baff30.jpg'

  },

  {nombre : 'Galon de Agua',
    descripcion:'7 Litro',
    precio:1.10,
    imageUrl:'https://i.pinimg.com/1200x/a4/cd/9e/a4cd9e0c4cf92e3331b8acf6a0a3a259.jpg'

  },

  {nombre : 'Lasaña de Carne',
    descripcion:'Pre-Calentar',
    precio:4.10,
    imageUrl:'https://www.plumrose.com.ec/images/virtuemart/product/LasagnaBolo-350-BAJA.png'

  },

  {nombre : 'Leche Chocolatada',
    descripcion:'Marca NESTLE',
    precio:2.10,
    imageUrl:'https://ibdsoluciones.com/wp-content/uploads/2022/10/12493742.png'

  },

  {nombre : 'Sal Cristal',
  descripcion:'1/2 kilo',
  precio:0.65,
  imageUrl:'https://www.continentalgrains.com/templates/yootheme/cache/15/funda%20sal%20500g-15f0af43.webp'

  },

  {nombre : 'Pulpa de Frutos Rojos',
    descripcion:'Para tu Juguito',
    precio:0.85,
    imageUrl:'https://www.supermaxi.com/wp-content/uploads/2024/08/items2Figm2F1000x10002F7862105711730-1-1.jpg'

  },

  {nombre : 'Agua de COCO',
    descripcion:'Para que te Refresque',
    precio:0.95,
    imageUrl:'https://www.supermaxi.com/wp-content/uploads/2024/08/7862123231005-1-11.jpg'

  },

  {nombre : 'Cafe',
    descripcion:'Instantaneo',
    precio:0.90,
    imageUrl:'https://www.supermaxi.com/wp-content/uploads/2025/05/7861006800864-1-11.jpg.webp'

  },

  {nombre : 'Pan de Almidon',
    descripcion:'Listo para hornear',
    precio:4.90,
    imageUrl:'https://www.facundo.com.ec/wp-content/uploads/2020/11/pan-yuca.png'

  },

  {nombre : 'Crema de Mani',
    descripcion:'Con Nueces',
    precio:3.90,
    imageUrl:'https://www.supermaxi.com/wp-content/uploads/2024/10/7861011803690-1.jpg'

  },

  {nombre : 'Cerveza Corona',
    descripcion:'Bebida Alcoholica',
    precio:1.90,
    imageUrl:'https://laguardawinebar.com/wp-content/uploads/2023/10/CORONA-600-X-600.png'

  },

  {nombre : 'Tampico',
    descripcion:'Una Leyenda',
    precio:0.90,
    imageUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTazYZtZ_Li41i2PclS7Q5cQPxo8daqTiEkHA&s'

  },

  {nombre : 'Colgate',
    descripcion:'Pasta Dental Triple Accion',
    precio:1.20,
    imageUrl:'https://farmaenlace.vtexassets.com/arquivos/ids/174999/0000123278-COLGATE-PAST-DENT-TRIPLE-ACC-22ML.jpg?v=638501917122730000'

  },

  {nombre : 'Carne de Hamburguesa',
    descripcion:'2 Unidades',
    precio:4.20,
    imageUrl:'https://www.supermaxi.com/wp-content/uploads/2024/08/7861018602210-1-3.jpg'

  },

  ];

}



  


