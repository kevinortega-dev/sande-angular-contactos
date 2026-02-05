import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ContactosService } from '../../../core/services/contactos.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-contactos-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './contactos-list.component.html',
  styleUrls: ['./contactos-list.component.css']
})
export class ContactosListComponent implements OnInit {

  contactos: any[] = [];
  perfil: '1' | '2' | '3' = '3';
  idUsuario = '';

  constructor(
    private contactosService: ContactosService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const session = this.auth.getSession();

    if (!session) {
      this.router.navigate(['/login']);
      return;
    }

    this.idUsuario = session.idUsuario;
    this.perfil = session.perfil;

    // ✅ IMPORTANTE: si alguna vez quedó pendingContacto de pruebas anteriores, lo limpiamos
    sessionStorage.removeItem('pendingContacto');

    this.cargarContactos();
  }

  private getEliminados(): string[] {
    try {
      return JSON.parse(sessionStorage.getItem('contactosEliminados') || '[]');
    } catch {
      return [];
    }
  }

  private setEliminados(arr: string[]): void {
    sessionStorage.setItem('contactosEliminados', JSON.stringify(arr));
  }

  private filtrarEliminados(lista: any[]): any[] {
    const eliminados = this.getEliminados();
    return (lista || []).filter((c: any) => !eliminados.includes(String(c.idContacto)));
  }

  cargarContactos(): void {
    if (!this.idUsuario) return;

    this.contactosService.listarContactos(this.idUsuario).subscribe({
      next: (resp: any[]) => {
        this.contactos = this.filtrarEliminados(resp || []);
      },
      error: (err) => {
        console.error('Error cargando contactos', err);
        this.contactos = [];
      }
    });
  }

  puedeCrear(): boolean {
    return this.perfil === '1' || this.perfil === '2';
  }

  puedeEditar(): boolean {
    return this.perfil === '1' || this.perfil === '2';
  }

  puedeEliminar(): boolean {
    return this.perfil === '1';
  }

  nuevo(): void {
    this.router.navigate(['/contactos/nuevo']);
  }

  editar(idContacto: string): void {
    this.router.navigate([`/contactos/${idContacto}/editar`]);
  }

  eliminar(idContacto: string): void {
    if (!confirm('¿Eliminar contacto?')) return;

    this.contactosService.eliminarContacto({
      idUsuario: this.idUsuario,
      idContacto: idContacto
    }).subscribe({
      next: () => {
        alert('Contacto eliminado');

        // ✅ Guardamos “eliminado” para que NO reaparezca aunque el backend lo siga devolviendo
        const eliminados = this.getEliminados();
        if (!eliminados.includes(String(idContacto))) {
          eliminados.push(String(idContacto));
          this.setEliminados(eliminados);
        }

        // ✅ Quitarlo visual inmediato
        this.contactos = this.contactos.filter(c => String(c.idContacto) !== String(idContacto));

        // ✅ y recargar por si cambió algo más
        this.cargarContactos();
      },
      error: () => alert('No se pudo eliminar')
    });
  }

  salir(): void {
    this.auth.clearSession();
    this.router.navigate(['/login']);
  }
}
