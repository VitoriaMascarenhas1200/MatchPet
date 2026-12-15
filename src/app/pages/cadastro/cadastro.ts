import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { ModalComponent } from '../../components/modal/modal';

function senhasIguaisValidator(control: AbstractControl): ValidationErrors | null {
  const senha = control.get('senha')?.value;
  const confirmarSenha = control.get('confirmarSenha')?.value;
  return senha === confirmarSenha ? null : { senhasDiferentes: true };
}

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.html',
  styleUrls: ['./cadastro.css'],
  imports: [ReactiveFormsModule, RouterLink, ModalComponent]
})
export class CadastroComponent implements OnInit {

  cadastroForm!: FormGroup;
  errorMsg = '';
  showPassword = false;
  enviando = false;
  tentouEnviar = false;

  mostrarTermos = false;
  mostrarLGPD = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cadastroForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(8)]],
      confirmarSenha: ['', [Validators.required]],
      aceitouTermos: [false, [Validators.requiredTrue]],
      aceitouLGPD: [false, [Validators.requiredTrue]]
    }, { validators: senhasIguaisValidator });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // Erro de um campo simples (aparece depois que a pessoa mexe nele ou tenta enviar).
  campoInvalido(nome: string): boolean {
    const campo = this.cadastroForm.get(nome);
    return !!campo && campo.invalid && (campo.touched || campo.dirty || this.tentouEnviar);
  }

  // Erro do campo "confirmar senha": vazio ou diferente da senha.
  get confirmarComErro(): boolean {
    const campo = this.cadastroForm.get('confirmarSenha');
    const mexeu = !!campo && (campo.touched || campo.dirty || this.tentouEnviar);
    return mexeu && (!!campo?.invalid || this.cadastroForm.hasError('senhasDiferentes'));
  }

  get aceiteComErro(): boolean {
    return this.tentouEnviar &&
      (this.cadastroForm.get('aceitouTermos')!.invalid || this.cadastroForm.get('aceitouLGPD')!.invalid);
  }

  onSubmit(): void {
    this.tentouEnviar = true;

    if (this.cadastroForm.invalid) {
      this.cadastroForm.markAllAsTouched();
      return;
    }

    const { nome, email, senha, aceitouTermos, aceitouLGPD } = this.cadastroForm.value;

    this.enviando = true;
    this.errorMsg = '';

    this.authService.cadastrar({ nome, email, senha, aceitouTermos, aceitouLGPD }).subscribe({
      next: (usuario) => {
        this.authService.salvarUsuario(usuario);
        this.router.navigate(['/match']);
      },
      error: (err) => {
        this.enviando = false;
        this.errorMsg = err.error?.message || 'Erro ao criar conta.';
      }
    });
  }
}