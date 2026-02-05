import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private auth: AuthService
  ) {
    this.form = this.fb.group({
      usuario: ['', Validators.required],
      clave: ['', Validators.required]
    });
  }

  login() {
    if (this.form.invalid) return;

    this.http.post<any[]>(
      'https://sandeonline.cl:2082/taskfocus/maestros/api/Test/Login',
      this.form.value
    ).subscribe({
      next: (resp) => {

        if (!resp || resp.length === 0) {
          alert('Credenciales inválidas');
          return;
        }

        const user = resp[0];

        const session = {
          idUsuario: user.idUsuario,
          nombre: user.nombre,
          apellido: user.apellido,
          perfil: user.perfil,
          token: this.auth.generateToken()
        };

        this.auth.saveSession(session);
        this.router.navigate(['/contactos']);
      },
      error: () => alert('Error al conectar con API')
    });
  }
}
