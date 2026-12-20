import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { UsuarioService } from '../../services/usuario';
import { NavbarComponent } from '../../components/navbar/navbar';

interface Aviso {
  texto: string;
  erro: boolean;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css'],
  imports: [ReactiveFormsModule, NavbarComponent]
})
export class PerfilComponent implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private usuarios = inject(UsuarioService);
  private router = inject(Router);

  dadosForm = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]]
  });
  senhaForm = this.fb.nonNullable.group({
    senhaAtual: ['', Validators.required],
    novaSenha: ['', [Validators.required, Validators.minLength(8)]]
  });
  excluirForm = this.fb.nonNullable.group({ senha: ['', Validators.required] });

  dadosAviso: Aviso | null = null;
  senhaAviso: Aviso | null = null;
  excluirAviso: Aviso | null = null;
  confirmandoExclusao = false;

  ngOnInit(): void {
    const usuario = this.auth.getUsuario();
    if (usuario) {
      this.dadosForm.patchValue({ nome: usuario.nome, email: usuario.email });
    }
  }

  salvarDados(): void {
    if (this.dadosForm.invalid) {
      this.dadosForm.markAllAsTouched();
      return;
    }
    this.usuarios.atualizar(this.dadosForm.getRawValue()).subscribe({
      next: perfil => {
        const atual = this.auth.getUsuario();
        if (atual) {
          this.auth.salvarUsuario({ ...atual, nome: perfil.nome, email: perfil.email });
        }
        this.dadosAviso = { texto: 'Dados atualizados com sucesso.', erro: false };
      },
      error: e => (this.dadosAviso = { texto: this.mensagem(e, 'Não foi possível atualizar os dados.'), erro: true })
    });
  }

  salvarSenha(): void {
    if (this.senhaForm.invalid) {
      this.senhaForm.markAllAsTouched();
      return;
    }
    const { senhaAtual, novaSenha } = this.senhaForm.getRawValue();
    this.usuarios.alterarSenha(senhaAtual, novaSenha).subscribe({
      next: () => {
        this.senhaForm.reset();
        this.senhaAviso = { texto: 'Senha alterada com sucesso.', erro: false };
      },
      error: e => (this.senhaAviso = { texto: this.mensagem(e, 'Não foi possível alterar a senha.'), erro: true })
    });
  }

  excluirConta(): void {
    if (this.excluirForm.invalid) {
      this.excluirForm.markAllAsTouched();
      return;
    }
    this.usuarios.excluirConta(this.excluirForm.getRawValue().senha).subscribe({
      next: () => {
        this.auth.logout();
        this.router.navigate(['/']);
      },
      error: e => (this.excluirAviso = { texto: this.mensagem(e, 'Não foi possível excluir a conta.'), erro: true })
    });
  }

  private mensagem(e: HttpErrorResponse, padrao: string): string {
    return e.error?.message ?? (e.status === 0 ? 'Não foi possível conectar ao servidor.' : padrao);
  }
}