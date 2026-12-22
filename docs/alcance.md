# Calculadora laboral de plataformas digitales

Prototipo público e independiente de pruebas. No es una aplicación oficial ni está autorizado para emitir determinaciones jurídicas.

## Alcance
- Ingresos mensuales, factor máximo aplicado automáticamente según categoría de transporte y vigencia, umbral y estimación del SBC.
- Parámetros normativos externos: `parametros.json` (vigencia, fuentes y revisión).
- Estimación parcial de 90 días integrada al resumen: salario diario bruto de seis meses completos consecutivos, sin otros conceptos ni determinación de procedencia. PTU e indemnización integral quedan fuera del alcance.
- Reporte imprimible de prueba, sin expedientes ni datos personales.

## Arquitectura
HTML, CSS, JavaScript separados; motor único. La antigua vista previa redirige a la página principal. No hay autenticación ni almacenamiento de capturas; el sitio y el código son públicos. No introducir datos reales o identificables.

## Validación
Revisión 22/12/2026: resolución de salario mínimo 2027 (DOF 21/12/2026); acuerdo de factores máximos publicado 26/12/2025 con vigencia desde 01/01/2026 y sin vencimiento expreso. Revisar publicaciones posteriores y los criterios de ingresos, redondeo y SBC antes de uso institucional.

## Identidad y seguridad
La versión pública no ostenta identidad oficial. El eventual despliegue institucional requiere autorización de identidad, aprobación jurídica, y, si se procesan expedientes, infraestructura y controles de acceso institucionales independientes de la visibilidad del repositorio.
