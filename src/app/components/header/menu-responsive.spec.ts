declare const $: any;

describe('Menú responsive', () => {
  let container: HTMLElement;

  beforeEach(() => {
    document.documentElement.classList.remove('nav-open');
    container = document.createElement('div');
    container.innerHTML = '<div class="main-panel"><button class="navbar-toggler" aria-expanded="false"></button></div>';
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.documentElement.classList.remove('nav-open');
    container.remove();
  });

  it('abre y cierra el menú y actualiza el estado accesible', () => {
    const button = container.querySelector('button') as HTMLButtonElement;
    button.click();
    expect(document.documentElement.classList.contains('nav-open')).toBeTrue();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(container.querySelector('#close-layer')).not.toBeNull();

    button.click();
    expect(document.documentElement.classList.contains('nav-open')).toBeFalse();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('cierra el menú al pulsar fuera de él', () => {
    const button = container.querySelector('button') as HTMLButtonElement;
    button.click();
    (container.querySelector('#close-layer') as HTMLElement).click();
    expect(document.documentElement.classList.contains('nav-open')).toBeFalse();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('puede abrirse si la clase se eliminó al cambiar de pantalla', () => {
    const button = container.querySelector('button') as HTMLButtonElement;
    button.click();
    document.documentElement.classList.remove('nav-open');
    $('.close-layer').remove();
    button.click();
    expect(document.documentElement.classList.contains('nav-open')).toBeTrue();
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });
});
