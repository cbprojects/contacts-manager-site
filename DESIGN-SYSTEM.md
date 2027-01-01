# Sistema visual CoffeeTech

La interfaz utiliza exclusivamente el tema oscuro. `ThemeService` aplica `data-theme="dark"` al documento, sin usar la preferencia anterior ni el modo del sistema. La luna del encabezado es un indicador, no un selector.

Los tokens y estilos compartidos viven en `src/assets/scss/_coffeetech-design.scss`, importado desde `src/styles.scss`. Las variables `--ct-*` reúnen superficies, texto, acentos, bordes, espaciado, radios, sombras y movimiento. El grid sigue utilizando Bootstrap, y los controles existentes conservan PrimeNG y Material Dashboard. Las animaciones de partículas y del logo respetan `prefers-reduced-motion`.

Los componentes con colores particulares o definidos por el usuario requieren revisión individual al reutilizar el sistema; estos estilos no garantizan por sí solos la conformidad WCAG.
