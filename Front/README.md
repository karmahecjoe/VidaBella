# BuenaVida · Frontend V7

Restaurante mexicano — proyecto académico de Desarrollo de Software IV y V.

## Ejecución

1. Descomprimir el ZIP conservando la estructura de carpetas.
2. Abrir `index.html` en Chrome o Edge. También se puede servir con Live Server o Apache/XAMPP.
3. Para XAMPP: copiar la carpeta `BuenaVida_Frontend_V7` a `C:\xampp\htdocs\`, iniciar Apache y abrir `http://localhost/BuenaVida_Frontend_V7/`.

No requiere Node.js para usar la página. Node.js es opcional para ejecutar las pruebas (`node pruebas/modelos-servicios.test.cjs`).

## Organización

- `index.html`: estructura semántica, formularios y secciones.
- `css/`: estilos separados por responsabilidad y cargados en el orden de la cascada; los ajustes responsive y de composición preservan la apariencia de V5.
- `js/modelos/modelos.js`: clases `Moneda`, `Sucursal`, `ProductoMenu`, `ProductoRegional`, `Usuario` y `Reserva`.
- `js/datos/`: catálogo de ejemplo, textos multilingües y diapositivas.
- `js/servicios/`: almacenamiento de demostración, servicios de cuenta/reserva y cliente HTTP.
- `js/interfaz/`: presentación, filtros, sucursales, idioma, cuenta, reservas y carrusel.
- `js/main.js`: suscripción a eventos de la interfaz e inicialización general.
- `assets/`: recursos de marca, portada, sucursales, platillos y bebidas con nombres descriptivos.
- `pruebas/`: pruebas ejecutables de las clases y servicios, incluyendo solicitudes HTTP simuladas.

## Conceptos aplicados

POO aplicada en el catálogo real de la interfaz:

- Encapsulamiento: `ProductoMenu` protege sus datos con `#datos`, `ProductoRegional` protege la sucursal con `#sucursal` y `Usuario` protege sus datos personales mediante campos privados y getters. `Moneda`, `AlmacenamientoLocal` y `ApiCliente` también conservan campos privados. El método estándar `toJSON()` permite guardar los perfiles sin romper el formato anterior.
- Herencia: `ProductoRegional extends ProductoMenu`, utiliza `super(datos)` y hereda `ObtenerPrecio()` y `ObtenerImagen()`.
- Polimorfismo: `DisponibleEn()` y `EsEspecialidad()` se redefinen en `ProductoRegional`. La interfaz usa estos mismos métodos para filtrar y mostrar tanto productos generales como especialidades, sin necesitar identificar su clase concreta.
- Abstracción: la interfaz utiliza los métodos públicos de los modelos y los servicios; no conoce sus detalles de almacenamiento o conversión de precios.

Ejemplo: los tacos al pastor están disponibles en las tres sucursales, mientras que los tacos de bulgogi y kimchi solo aparecen en Seúl. Ambos utilizan el mismo método `DisponibleEn(indiceSucursal)`, con resultados distintos.

Eventos: `click`, `change`, `submit`, gestos táctiles, observación de intersección y visibilidad de la pestaña. Capas de frontend: presentación, modelos, datos y servicios. Validaciones de formularios y manejo de excepciones en almacenamiento y solicitudes HTTP. Funciones y clases en PascalCase, variables en camelCase, constantes fijas en SNAKE_CASE.

## Integración con el equipo de backend

La web funciona en modo demostración. El registro y el ingreso no autentican ni guardan contraseñas; no introducir credenciales reales. Las reservas son solicitudes locales pendientes, no reservas reales. No existe conexión directa a SQL Server desde el navegador.

El archivo `js/servicios/api.js` contiene la clase `ApiCliente` con GET, POST, PUT y DELETE, manejo de respuestas HTTP y timeout. Ejemplo de uso (la URL y las rutas deben acordarse con el equipo):

```js
const api = new ApiCliente('URL_BASE_DE_LA_API');
const respuesta = await api.Obtener('RUTA_ACORDADA');
```

No se inventaron endpoints. Para conectar la API, sustituir los servicios de demostración por servicios asíncronos que usen `ApiCliente`, adaptar el renderizado al catálogo y DTO reales, y usar el mecanismo de autenticación del backend. Coordinar CORS si los orígenes son distintos. El backend debe validar identidad, permisos, capacidad, disponibilidad de mesas y reservas. Las fechas y horas de reserva deben manejarse en la zona de la sucursal. En el prototipo se validan con la hora del navegador.

El catálogo de ejemplo utiliza índices de sucursal 0/1/2; mapearlos a los IDs reales de la API. El esquema SQL suministrado no incluye relación Plato-Sucursal; las especialidades exclusivas son un comportamiento de muestra hasta que el equipo defina su persistencia. La moneda se calcula con las tasas fijas del script SQL: USD 1, EUR 0.92, KRW 1340.50. Precios ilustrativos.

## Recursos visuales

Se conservaron el logo, el diseño negro y dorado, las llamas, las animaciones y las imágenes de la V5. Son imágenes generadas o referenciales; algunas son recortes de resolución limitada y no representan fotografías reales del restaurante.

## Verificación V7

Se ejecutaron las pruebas de modelos, encapsulamiento, herencia, polimorfismo, catálogo, moneda, servicios de cuenta y reservas y cliente HTTP simulado. Se revisó la sintaxis de los archivos JavaScript. No se modificó el HTML, el CSS ni las imágenes respecto a V6. No se ha comprobado esta versión en un navegador con recursos cargados ni con una API real.
