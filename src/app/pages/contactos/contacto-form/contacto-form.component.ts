import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ContactosService } from '../../../core/services/contactos.service';
import { BaseComponent } from '../../../core/base/base.component';

@Component({
  selector: 'app-contacto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './contacto-form.component.html',
  styleUrls: ['./contacto-form.component.css']
})
export class ContactoFormComponent extends BaseComponent implements OnInit {

  form!: FormGroup;
  modo: 'nuevo' | 'editar' = 'nuevo';
  idUsuario = '';
  idContacto = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private contactosService: ContactosService
  ) {
    super(); // ✅ obligatorio al extender BaseComponent

    this.form = this.fb.group({
      rutContacto: ['', Validators.required],
      nombreContacto: ['', Validators.required],
      abreviacion: [''],
      telefono: [''],
      email: ['']
    });
  }

  ngOnInit(): void {
    const session = this.auth.getSession();

    if (!session) {
      this.router.navigate(['/login']);
      return;
    }

    this.idUsuario = session.idUsuario;

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.modo = 'editar';
      this.idContacto = id;

      // en editar no se cambia el rut
      this.form.get('rutContacto')?.disable();

      this.cargarDetalle();
    }
  }

  cargarDetalle(): void {
    this.contactosService.obtenerContacto(this.idUsuario, this.idContacto).subscribe({
      next: (c: any) => {
        const item = Array.isArray(c) ? c[0] : c;

        if (!item) {
          this.notify('No se encontró el contacto');
          this.router.navigate(['/contactos']);
          return;
        }

        this.form.patchValue({
          rutContacto: item.rutContacto ?? '',
          nombreContacto: item.nombreContacto ?? '',
          abreviacion: item.abreviacion ?? '',
          telefono: item.telefono ?? '',
          email: item.email ?? ''
        });
      },
      error: (err) => {
        this.logError('cargarDetalle', err);
        this.notify('Error al cargar detalle');
      }
    });
  }

  guardar(): void {
    if (this.form.invalid) return;

    // getRawValue incluye campos deshabilitados (rutContacto en editar)
    const raw = this.form.getRawValue();

    if (this.modo === 'nuevo') {

      const payload = {
        idUsuario: this.idUsuario,
        idContacto: '0',
        rutContacto: raw.rutContacto,
        nombreContacto: raw.nombreContacto,
        abreviacion: raw.abreviacion ?? '',
        telefono: raw.telefono ?? '',
        email: raw.email ?? ''
      };

      this.contactosService.crearContacto(payload).subscribe({
        next: () => {
          this.notify('Contacto creado');
          sessionStorage.removeItem('pendingContacto');
          this.router.navigate(['/contactos']);
        },
        error: (err) => {
          this.logError('crearContacto', err);
          this.notify('No se pudo crear');
        }
      });

    } else {

      const payload = {
        idUsuario: this.idUsuario,
        idContacto: this.idContacto,
        nombreContacto: raw.nombreContacto,
        abreviacion: raw.abreviacion ?? '',
        telefono: raw.telefono ?? '',
        email: raw.email ?? ''
      };

      this.contactosService.actualizarContacto(payload).subscribe({
        next: () => {
          this.notify('Contacto actualizado');
          sessionStorage.removeItem('pendingContacto');
          this.router.navigate(['/contactos']);
        },
        error: (err) => {
          this.logError('actualizarContacto', err);
          this.notify('No se pudo actualizar');
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/contactos']);
  }
}
