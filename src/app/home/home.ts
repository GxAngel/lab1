import { Component } from '@angular/core';
import { Productoservice } from '../core/services/productoservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
    standalone: true, 
  imports: [CommonModule,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  productos:any[]=[];
  nuevoProducto = { nombre: '', precio: '', categoria_id: '' };

 /**
  * 
  */
  constructor(private productoService:Productoservice){
    this.listarProductos();
  }
  listarProductos(): void
  {
    this.productoService.listaProductos().subscribe({
      next:(data)=> {
     
        this.productos = data
        console.log(this.productos);
      },
      error:(err)=>console.error('error al cargar el producto',err)
    })
  }
  crearProducto(): void {
    this.productoService.crearProducto(this.nuevoProducto).subscribe({
      next: () => {
        alert('✅ Producto agregado correctamente');
        this.listarProductos(); // vuelve a cargar la lista
        this.nuevoProducto = { nombre: '', precio: '', categoria_id: '' }; // limpia el formulario
      },
      error: (err) => console.error('Error al crear el producto', err)
    });
  }
  
}
