import { Component, OnInit } from '@angular/core';
import { Cliente } from '../cliente';
import { ClienteService } from '../cliente.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-cliente',
  templateUrl: './cliente.component.html',
  styleUrls: ['./cliente.component.css']
})
export class ClienteComponent implements OnInit {

  data: Cliente[] = [];
  current_client: Cliente = new Cliente();
  crud_operation = { is_new: false, is_visible: false };

  constructor(private service: ClienteService) {}

  ngOnInit() {
   this.datos();
}


datos(){
  this.service.read().subscribe(
    (res: Cliente[]) => {
      console.log('Datos recibidos desde Laravel:', res);
      this.data = res;
      console.log(this.data);
    },
    (error) => {
      console.error('Error al conectar con Laravel:', error);
    }
  );
}

   new() {
    this.current_client = new Cliente();
    this.crud_operation.is_visible = true;
    this.crud_operation.is_new = true;
  }

  save() {
    if (this.crud_operation.is_new) {
      this.service.insert(this.current_client).subscribe(
        (res) => {
          // Clear current client and hide the form
          this.current_client = new Cliente();
          this.crud_operation.is_visible = false;
  
          // Show SweetAlert after saving the client
          Swal.fire({
            title: 'Éxito!',
            text: 'Usuario registrado correctamente.',
            icon: 'success',
            confirmButtonText: 'Aceptar'
          });
  
          this.ngOnInit();
        },
        (error) => {
         
          console.error('Error al guardar el registro:', error);
        }
      );
      return;
    }
  
  

    this.service.update(this.current_client).subscribe(res => {
      this.current_client = new Cliente();
      this.crud_operation.is_visible = false;
      this.ngOnInit();
    });
  }

  edit(row: Cliente) {
    this.crud_operation.is_visible = true;
    this.crud_operation.is_new = false;
    this.current_client = { ...row };
  }

  

delete(cliente: Cliente) {
  Swal.fire({
    title: '¿Estás seguro?',
    text: `¿Seguro que deseas eliminar el registro del cliente ${cliente.nombre}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
  }).then((result) => {
    if (result.isConfirmed) {
      // Si el usuario confirma, procede con la eliminación
      console.log(cliente.id);
      this.service.delete(cliente.id).subscribe(res => {
        this.crud_operation.is_new = false;
        this.ngOnInit();
        // Notifica que la eliminación fue exitosa
        Swal.fire(
          'Eliminado!',
          'El registro ha sido eliminado correctamente.',
          'success'
        );
      });
    } else {
      Swal.fire(
        'Cancelado',
        'La eliminación ha sido cancelada.',
        'info'
      );
    }
  });

}
}
