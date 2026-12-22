# Calculadora laboral de plataformas digitales
Prototipo público de prueba, independiente y no oficial. Referencia Ciudad de México. Usar únicamente datos ficticios.

- Parámetros: `parametros.json`
- Pruebas matemáticas: `node tests/calculos.test.js`
- Pruebas de interfaz: instalar Playwright (`npm install --no-save playwright`, `npx playwright install chromium`), ejecutar un servidor local (`python -m http.server 8000`) y después `node tests/interfaz.test.cjs`.
- Alcance y limitaciones: [docs/alcance.md](docs/alcance.md).

Para ejecutar la calculadora, servir la raíz por HTTP, no abrir directamente el archivo HTML.
