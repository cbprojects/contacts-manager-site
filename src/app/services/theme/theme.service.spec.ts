import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  it('utiliza el tema oscuro independientemente de preferencias anteriores', () => {
    localStorage.setItem('contacts-manager.theme', 'light');
    new ThemeService();
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
    localStorage.removeItem('contacts-manager.theme');
  });
});
