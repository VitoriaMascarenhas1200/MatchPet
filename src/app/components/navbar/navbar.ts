import { Component, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IconePataComponent } from '../../components/icone-pata/icone-pata';
import { AuthService } from '../../services/auth';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, IconePataComponent],
  templateUrl: 'navbar.html',
  styleUrl: 'navbar.css'
})
export class NavbarComponent implements OnInit {

  // Mostra só a logo (usado na tela de login).
  @Input() somenteLogo = false;
  // Mostra o botão "Dar Match" no topo (usado na home).
  @Input() mostrarDarMatch = false;

  usuario: User | null = null;
  menuAberto = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private elementRef: ElementRef<HTMLElement>
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();
  }

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  darMatch(): void {
    if (this.authService.isLogado()) {
      this.router.navigate(['/match']);
    } else {
      this.router.navigate(['/login'], { queryParams: { redirect: '/match' } });
    }
  }

  logout(): void {
    this.authService.logout();
    this.usuario = null;
    this.menuAberto = false;
    this.router.navigate(['/']);
  }

  // Fecha o menu ao clicar fora dele.
  @HostListener('document:click', ['$event'])
  aoClicarNoDocumento(evento: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(evento.target as Node)) {
      this.menuAberto = false;
    }
  }

  @HostListener('document:keydown.escape')
  aoApertarEsc(): void {
    this.menuAberto = false;
  }
}