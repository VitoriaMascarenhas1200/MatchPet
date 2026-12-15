import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrl: './modal.css'
})
export class ModalComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() titulo = '';
  @Input() tamanho: 'sm' | 'md' | 'lg' = 'md';
  @Input() centralizarRodape = false;
  @Output() fechar = new EventEmitter<void>();

  @ViewChild('botaoFechar') botaoFechar?: ElementRef<HTMLButtonElement>;

  ngOnInit(): void {
    // Impede a página de trás de rolar enquanto o modal está aberto.
    document.body.style.overflow = 'hidden';
  }

  ngAfterViewInit(): void {
    // Leva o foco do teclado para dentro do modal.
    this.botaoFechar?.nativeElement.focus();
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  aoApertarEsc(): void {
    this.fechar.emit();
  }
}