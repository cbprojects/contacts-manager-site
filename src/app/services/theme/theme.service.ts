import { Injectable } from '@angular/core';

/** La aplicación utiliza una sola apariencia oscura. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor() {
    document.documentElement.dataset['theme'] = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }
}
