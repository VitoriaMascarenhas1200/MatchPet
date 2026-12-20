import { Component } from '@angular/core';

// Ícone de patinha em SVG: herda a cor do texto (currentColor) e o tamanho da fonte (1em).
@Component({
  selector: 'app-icone-pata',
  template: `
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">
      <ellipse cx="5.5" cy="10" rx="2.2" ry="2.9" />
      <ellipse cx="9.8" cy="5.6" rx="2.2" ry="2.9" />
      <ellipse cx="14.2" cy="5.6" rx="2.2" ry="2.9" />
      <ellipse cx="18.5" cy="10" rx="2.2" ry="2.9" />
      <path d="M12 11c-3.3 0-6 2.9-6 5.6 0 1.9 1.5 3 3.2 3 1.1 0 1.8-.4 2.8-.4s1.7.4 2.8.4c1.7 0 3.2-1.1 3.2-3 0-2.7-2.7-5.6-6-5.6z" />
    </svg>
  `,
  styles: `:host { display: inline-flex; vertical-align: -0.125em; }`
})
export class IconePataComponent {}