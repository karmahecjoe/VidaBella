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
- `js/datos/`: metadatos visuales para conservar imágenes y traducciones; los platos y precios se cargan desde la API.
- `js/servicios/`: almacenamiento de preferencia de sucursal, cliente HTTP y servicios conectados a la API para cuenta y reservas.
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

## Integración con la API del equipo

El frontend utiliza `js/servicios/api.js` mediante la instancia compartida `apiCliente`. La URL predeterminada es `https://localhost:7152`, según el perfil HTTPS de `VidaBella/Properties/launchSettings.json`. Si el backend utiliza otra dirección, cambiar `API_BASE_URL` en `api.js` o definir `window.BUENAVIDA_API_URL` antes de cargar ese archivo.

Endpoints utilizados:

- `GET /api/Platos`: catálogo y precios.
- `POST /api/Usuarios`: registro de clientes (RolId 4, según los roles semilla compartidos por el equipo).
- `POST /api/Auth/login`: inicio de sesión.
- `PUT /api/Usuarios/{id}`: actualización de perfil; el formulario pide confirmar la contraseña porque el DTO actual la exige.
- `GET /api/Mesas` y `GET /api/Reservas`: consulta de mesas y reservas para seleccionar una mesa disponible.
- `POST /api/Reservas`: creación de una reserva en la API.
- `PUT /api/Reservas/{id}/cancelar`: cancelación de una reserva.

`ApiCliente` conserva el estado HTTP y el mensaje de la API, incluidos 400, 401, 404, 409 y 500. La sesión de usuario se mantiene en memoria; como el backend actual no devuelve un token de sesión, el cliente deberá iniciar sesión nuevamente al recargar la página. La preferencia de sucursal sí se conserva localmente, pero las cuentas y reservas ya no se guardan allí.

El DTO `ReservaDto` actual no devuelve `UsuarioId`, correo, tipo de comida ni alergias. Por eso, el historial del cliente se filtra por `NombreCliente`; dos clientes con el mismo nombre podrían ver coincidencias. La API tampoco tiene una ruta para modificar reservas; esa acción informa que el endpoint no existe y no realiza un cambio local.

**Requisitos pendientes del backend para que la conexión real funcione:** el `Program.cs` del ZIP no registra `IPlatoService`, `IReservaService` ni `IMesaService`; tampoco configura CORS para el origen del frontend. Además, `PlatoService` asigna propiedades `bool?` del modelo a propiedades `bool` de `PlatoDto`, lo que debe revisarse para compilar. Estos archivos de C# no se modificaron en esta corrección, de acuerdo con el alcance solicitado. Coordinar esos puntos con el responsable de la API antes de probar desde Live Server o XAMPP.

Para ejecutar las pruebas simuladas desde esta carpeta: `node pruebas/modelos-servicios.test.cjs`. Las pruebas no sustituyen una prueba con la API y SQL Server reales.

## Recursos visuales

Se conservaron el logo, el diseño negro y dorado, las llamas, las animaciones y las imágenes de la V5. Son imágenes generadas o referenciales; algunas son recortes de resolución limitada y no representan fotografías reales del restaurante.

## Verificación de integración frontend

Se ejecutaron pruebas simuladas de carga del catálogo, registro, inicio de sesión, actualización de perfil, creación y cancelación de reservas y errores HTTP 400, 401, 404, 409 y 500. También se revisó la sintaxis de los archivos JavaScript. No se modificaron CSS, imágenes ni el diseño visual. No se pudo verificar la conexión real con SQL Server porque la configuración del backend indicada arriba sigue pendiente.
