# BuenaVida — Frontend

Proyecto académico de restaurante mexicano con tres sucursales: Panamá, Madrid y Seúl. El frontend presenta el menú, permite cambiar idioma y sucursal, consulta los productos mediante la API y ofrece formularios de cuenta y reservas.

## 1. Cómo ejecutar el proyecto

1. Descomprimir el proyecto conservando las carpetas.
2. Abrir la carpeta `Front` en Visual Studio Code.
3. Ejecutar `index.html` con Live Server o servir la carpeta mediante Apache/XAMPP.
4. Verificar que la API de VidaBella esté iniciada y que la dirección configurada en `js/servicios/api.js` sea correcta.
5. Abrir la consola del navegador (F12) si se necesita revisar errores de conexión o carga.

El frontend no necesita Node.js para ejecutarse en el navegador. Node.js se utiliza únicamente para ejecutar las pruebas automatizadas.

## 2. Organización general

```text
Front/
│
├── index.html                  # Página principal y estructura de las secciones.
├── sobre-nosotros.html         # Página informativa sobre el concepto BuenaVida.
├── admin.html                  # Vista del rol Administrador.
├── chef.html                   # Vista del rol Chef.
├── mesero.html                 # Vista del rol Mesero.
│
├── assets/                     # Imágenes y recursos visuales.
│   ├── marca/                  # Logotipo, mascota y elementos gráficos.
│   ├── portada/                # Fotografías del Home.
│   ├── sucursales/             # Fotografías de Panamá, Madrid y Seúl.
│   ├── platillos/              # Fotografías de los platos.
│   └── bebidas/                # Fotografías de las bebidas.
│
├── css/                        # Presentación separada por responsabilidad.
│   ├── base.css                # Colores, tipografía y estilos globales compartidos.
│   ├── componentes.css         # Formularios, diálogos, estados y componentes comunes.
│   ├── animaciones.css         # Animaciones reutilizadas por todas las pantallas.
│   ├── paginas/
│   │   ├── index.css           # Home, catálogo, sucursales, noticias y footer.
│   │   └── sobre-nosotros.css  # Estilos propios de la página informativa.
│   └── paneles/
│       ├── dashboard.css       # Base compartida de administrador, chef y mesero.
│       ├── admin.css           # Reporte de ventas.
│       ├── chef.css            # Órdenes de cocina.
│       └── mesero.css          # Estado de las mesas.
│
├── js/
│   ├── README.md               # Explica las capas y el orden de carga de JavaScript.
│   ├── main.js                 # Punto de entrada y coordinación de eventos.
│   ├── dashboard.js            # Validación común de los paneles internos.
│   │
│   ├── modelos/
│   │   └── modelos.js          # Clases Moneda, Sucursal, ProductoMenu,
│   │                            # ProductoRegional, Usuario y Reserva.
│   │
│   ├── datos/
│   │   ├── catalogo.js         # Metadatos visuales y carga desde GET /api/Platos.
│   │   └── traducciones.js     # Textos de interfaz en español, inglés y coreano.
│   │
│   ├── servicios/
│   │   ├── api.js              # Cliente HTTP centralizado.
│   │   ├── almacenamiento.js   # Preferencias locales no sensibles.
│   │   ├── cuentaServicio.js   # Registro, inicio de sesión y perfil.
│   │   └── reservaServicio.js  # Consulta, creación y cancelación de reservas.
│   │
│   ├── interfaz/
│   │   ├── estado.js           # Estado global, utilidades y diálogos.
│   │   ├── menu.js             # Renderizado del catálogo y filtros.
│   │   ├── sucursales.js       # Tarjetas y selección de sucursal.
│   │   ├── idioma.js           # Cambio de idioma.
│   │   ├── cuenta.js           # Formularios y panel de cuenta.
│   │   ├── reservas.js         # Validación y presentación de reservas.
│   │   └── carrusel.js         # Controles y animación de portada.
│   │
│   └── vistas/
│       ├── admin.js            # Funciones del panel de administración.
│       ├── chef.js             # Funciones del panel de cocina.
│       └── mesero.js           # Funciones del panel de mesero.
│
├── pruebas/
│   └── modelos-servicios.test.cjs
│
└── docs/
    └── ARQUITECTURA_FRONTEND.md
```

## 3. Responsabilidad de cada capa

### HTML — estructura

`index.html` contiene la estructura semántica de la página principal. Las secciones están separadas y comentadas: portada, catálogo, historia, sucursales, reservas, noticias, contacto y pie de página.

`sobre-nosotros.html` contiene la historia y el concepto del restaurante. Las páginas `admin.html`, `chef.html` y `mesero.html` corresponden a los paneles internos.

### CSS — presentación

La presentación se divide en hojas pequeñas y relacionadas, siguiendo el orden por responsabilidades del laboratorio 7. Todas las páginas comparten `base.css` y `animaciones.css`; las pantallas cargan después sus propios estilos.

- `base.css`: variables, colores, tipografía, accesibilidad y utilidades globales.
- `componentes.css`: formularios, diálogos, mensajes y elementos reutilizables del Home.
- `animaciones.css`: movimientos y transiciones compartidos.
- `paginas/index.css`: portada, menú, sucursales, reservas, noticias y pie de página.
- `paginas/sobre-nosotros.css`: diseño exclusivo de la página Sobre nosotros.
- `paneles/dashboard.css`: estilos que heredan administrador, chef y mesero.
- `paneles/admin.css`, `chef.css` y `mesero.css`: ajustes propios de cada panel.

El orden de los enlaces `<link>` es importante: primero se cargan los estilos compartidos y luego los estilos particulares para que cada pantalla pueda personalizarlos sin duplicar la base.

### JavaScript — lógica

El código conserva una estructura por responsabilidades, con comentarios de propósito al inicio de cada módulo:

- `modelos/` representa los conceptos del frontend mediante clases.
- `datos/` mantiene las traducciones y los metadatos visuales del catálogo.
- `servicios/` concentra las peticiones HTTP y las operaciones que usan la API.
- `interfaz/` actualiza el DOM y responde a las acciones del usuario.
- `vistas/` contiene la lógica exclusiva de administrador, chef y mesero.
- `dashboard.js` aporta funciones compartidas de seguridad y sesión para los paneles.
- `main.js` registra los eventos e inicia los componentes de la página principal.

Las páginas mantienen el orden de carga de sus scripts. No se cambió el modelo de scripts clásicos ni los endpoints de la API.

## 4. Orden de carga de la página principal

Los scripts de `index.html` utilizan `defer` y se cargan en este orden:

1. Modelos.
2. Metadatos del catálogo.
3. Traducciones.
4. Almacenamiento y cliente HTTP.
5. Servicios de cuenta y reservas.
6. Estado y módulos de interfaz.
7. `main.js`, que conecta eventos y ejecuta la inicialización.

Este orden permite que cada módulo encuentre disponibles las clases, datos y servicios que necesita.

## 5. Comunicación con la API

El cliente HTTP compartido se encuentra en `js/servicios/api.js`. Su instancia `apiCliente` es utilizada por los servicios de cuenta, reservas y catálogo.

Flujo general:

```text
index.html
    |
    v
js/interfaz/ (presentación y eventos)
    |
    v
js/servicios/ (operaciones y peticiones HTTP)
    |
    v
ApiCliente
    |
    v
API REST de VidaBella
    |
    v
SQL Server
```

La URL predeterminada se configura en `API_BASE_URL` dentro de `js/servicios/api.js`. También puede definirse `window.BUENAVIDA_API_URL` antes de cargar el cliente.

Endpoints que utiliza el frontend:

- `GET /api/Platos`: catálogo y precios.
- `POST /api/Usuarios`: registro.
- `POST /api/Auth/login`: inicio de sesión.
- `PUT /api/Usuarios/{id}`: actualización del perfil.
- `GET /api/Mesas`: consulta de mesas.
- `GET /api/Reservas`: consulta de reservas.
- `POST /api/Reservas`: creación de reservas.
- `PUT /api/Reservas/{id}/cancelar`: cancelación de reservas.

`ApiCliente` centraliza los métodos HTTP, procesa las respuestas JSON, controla los tiempos de espera y transforma las respuestas no exitosas en errores que la interfaz puede presentar.

## 6. Catálogo e imágenes

Los productos se cargan desde `GET /api/Platos`. El archivo `js/datos/catalogo.js` conserva los metadatos de presentación que no forman parte del DTO de la API, como la ruta de la fotografía, las traducciones del nombre y la categoría visual.

La relación entre el producto y su fotografía se realiza primero por nombre normalizado y después por ID como respaldo. Esto evita depender exclusivamente de que SQL Server haya reiniciado los valores `IDENTITY`.

Las imágenes se guardan en `assets/platillos/` y `assets/bebidas/`. Para agregar una fotografía nueva, se debe colocar en la carpeta correspondiente y registrar su ruta en `catalogoPresentacion`.

## 7. Cuenta y reservas

El formulario de registro e inicio de sesión se genera desde `js/interfaz/cuenta.js`. Las operaciones se delegan a `CuentaServicio`, que envía los datos a la API.

Las reservas se validan en el modelo `Reserva` y en `js/interfaz/reservas.js`. `ReservaServicio` consulta mesas y reservas existentes antes de enviar la solicitud de creación.

La interfaz informa los errores HTTP recibidos de la API. Los códigos 400, 401, 404, 409 y 500 tienen mensajes preparados en `js/servicios/api.js`.

## 8. Redes sociales y noticias

Los iconos de Instagram, Facebook, TikTok y YouTube utilizan SVG incluidos en el HTML/CSS, sin depender de una biblioteca externa. Las direcciones incluidas son enlaces genéricos de las plataformas; deben sustituirse por los perfiles oficiales de BuenaVida si se crean.

La sección de noticias utiliza fotografías que ya existen dentro de `assets/`. No referencia un video local inexistente.

## 9. Convenciones de código

- Clases y funciones públicas: PascalCase cuando corresponde a la convención existente del proyecto.
- Variables y funciones locales: camelCase.
- Constantes globales: SNAKE_CASE.
- Cada archivo debe mantener una sola responsabilidad principal.
- Los métodos y secciones importantes deben incluir comentarios breves que expliquen su objetivo, no repetir literalmente cada instrucción.
- Antes de hacer commit, ejecutar las pruebas y revisar los cambios en Git.

## 10. Presentación sin estilos en línea

Los HTML y las plantillas generadas por JavaScript utilizan clases CSS en lugar de atributos `style`. Así, la apariencia queda en la carpeta `css/` y la lógica permanece en `js/`. Los comentarios describen la función de cada archivo y de los bloques principales.

## 11. Pruebas

Desde la carpeta `Front`, ejecutar:

```bash
node pruebas/modelos-servicios.test.cjs
```

Estas pruebas verifican modelos y servicios con respuestas simuladas. No reemplazan la prueba de integración con la API y SQL Server reales.

## 12. Observaciones de integración

Este ZIP modifica el frontend. No cambia los controladores, servicios, DTO ni configuración de C#.

Antes de la demostración final, el equipo debe comprobar que la API esté ejecutándose, que la URL HTTPS sea correcta, que el certificado sea confiable y que CORS permita el origen desde el que se sirve el frontend.

La sesión del usuario se conserva en memoria en el navegador actual; el backend debe proporcionar un mecanismo de autenticación persistente si se requiere mantenerla después de recargar la página.
