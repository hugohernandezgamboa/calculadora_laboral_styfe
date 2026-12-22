# Calculadora laboral de plataformas digitales

Prototipo público e independiente de pruebas. No es una aplicación oficial ni está autorizado para emitir determinaciones jurídicas.

## Alcance
- Ingresos mensuales, factor máximo aplicado automáticamente según categoría de transporte y vigencia, umbral y estimación del SBC.
- Parámetros normativos externos: `parametros.json` (vigencia, fuentes y revisión).
- Estimación parcial de tres meses, con referencia provisional y advertencias por inactividad y falta de datos. La conversión del tiempo efectivamente laborado a años, el cálculo de los veinte días por año, salarios vencidos, intereses y PTU requieren validación jurídica y están pendientes.
- Reporte imprimible de prueba, sin expedientes ni datos personales.

## Arquitectura
HTML, CSS, JavaScript separados; motor único. La antigua vista previa redirige a la página principal. No hay autenticación ni almacenamiento de capturas; el sitio y el código son públicos. No introducir datos reales o identificables.

## Validación
Revisión 22/12/2026: resolución de salario mínimo 2027 (DOF 21/12/2026); acuerdo de factores máximos publicado 26/12/2025 con vigencia desde 01/01/2026 y sin vencimiento expreso. Revisar publicaciones posteriores y los criterios de base salarial, periodos de referencia, redondeo, SBC, inactividad y cálculo de prestaciones antes de uso institucional.

## Identidad y seguridad
La versión pública no ostenta identidad oficial. El eventual despliegue institucional requiere autorización de identidad, aprobación jurídica, y, si se procesan expedientes, infraestructura y controles de acceso institucionales independientes de la visibilidad del repositorio.
