import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { NavbarComponent } from '../../components/navbar/navbar';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [ReactiveFormsModule, RouterLink, NavbarComponent]
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  errorMsg = '';
  showPassword = false;
  enviando = false;
  tentouEnviar = false;

  // Só aceitamos voltar para estas páginas (evita redirecionamentos estranhos).
  private readonly destinosPermitidos = ['/match', '/status'];
  private destino = '/match';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Lê para onde a pessoa queria ir antes de ser mandada para o login.
    const redirect = this.route.snapshot.queryParamMap.get('redirect');
    if (redirect) {
      const caminho = redirect.startsWith('/') ? redirect : `/${redirect}`;
      if (this.destinosPermitidos.includes(caminho)) {
        this.destino = caminho;
      }
    }

    // Se já estiver logado, vai direto para o destino.
    if (this.authService.isLogado()) {
      this.router.navigateByUrl(this.destino);
    }

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required]]
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  campoInvalido(nome: string): boolean {
    const campo = this.loginForm.get(nome);
    return !!campo && campo.invalid && (campo.touched || campo.dirty || this.tentouEnviar);
  }

  onSubmit(): void {
    this.tentouEnviar = true;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const dados = this.loginForm.value as { email: string; senha: string };
    this.enviando = true;
    this.errorMsg = '';

    this.authService.login(dados.email, dados.senha).subscribe({
      next: (user) => {
        this.authService.salvarUsuario(user);
        this.router.navigateByUrl(user.papel === 'admin' ? '/admin' : this.destino);
      },
      error: (err) => {
        this.enviando = false;
        this.errorMsg = err.error?.message || 'Erro ao realizar login.';
      }
    });
  }
}