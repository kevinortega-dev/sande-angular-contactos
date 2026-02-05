import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ContactosService {

  private readonly baseUrl =
    'https://sandeonline.cl:2082/taskfocus/maestros/api/Test';

  constructor(private http: HttpClient) {}

  listarContactos(idUsuario: string) {
    return this.http.get<any[]>(
      `${this.baseUrl}/ListarContactos/${idUsuario}`
    );
  }

  obtenerContacto(idUsuario: string, idContacto: string) {
    return this.http.get<any>(
      `${this.baseUrl}/ListaContacto/${idUsuario}/${idContacto}`
    );
  }

  crearContacto(body: any) {
    return this.http.post(
      `${this.baseUrl}/CreaContacto`,
      body
    );
  }

  actualizarContacto(body: any) {
    return this.http.post(
      `${this.baseUrl}/UpdateContacto`,
      body
    );
  }

  eliminarContacto(body: any) {
    return this.http.post(
      `${this.baseUrl}/DeleteContacto`,
      body
    );
  }
}
