# Arquitectura del frontend de BuenaVida

## Objetivo

Organizar el frontend por responsabilidades, siguiendo la separación aplicada en el laboratorio API Planilla: HTML define la estructura, CSS presenta cada pantalla, JavaScript gestiona la interacción y los servicios se comunican con la API.

## Organización de presentación (CSS)

| Archivo | Responsabilidad |
|---|---|
| `css/base.css` | Variables, tipografía, accesibilidad y utilidades globales que comparten todas las páginas. |
| `css/componentes.css` | Formularios, diálogos, paneles, estados y componentes reutilizables del Home. |
| `css/animaciones.css` | Animaciones y transiciones compartidas. |
| `css/paginas/index.css` | Portada, catálogo, sucursales, reservas, noticias y pie de página de `index.html`. |
| `css/paginas/sobre-nosotros.css` | Historia, valores, redes y diseño de `sobre-nosotros.html`. |
| `css/paneles/dashboard.css` | Encabezado, tarjetas, botones y estados que comparten los paneles internos. |
| `css/paneles/admin.css` | Reporte de ventas del administrador. |
| `css/paneles/chef.css` | Presentación de órdenes en cocina. |
| `css/paneles/mesero.css` | Presentación del estado de las mesas. |

Cada página carga primero la base global y después las hojas particulares. De esta manera, administrador, chef y mesero heredan los mismos colores, tipografía y componentes, pero pueden tener ajustes específicos sin duplicar reglas.

Las animaciones se mantienen en un solo archivo y pueden ser utilizadas por todas las páginas. También se respeta la preferencia del sistema para reducir el movimiento.

## Organización de JavaScript

| Carpeta / archivo | Responsabilidad |
|---|---|
| `js/modelos/` | Clases y validaciones de las entidades del frontend. |
| `js/datos/` | Traducciones y metadatos visuales del catálogo. |
| `js/servicios/` | Cliente HTTP, preferencias locales, cuenta y reservas. |
| `js/interfaz/` | Eventos, renderizado y acciones del usuario. |
| `js/vistas/` | Código exclusivo de administrador, chef y mesero. |
| `js/dashboard.js` | Validación de acceso y utilidades compartidas de los paneles. |
| `js/main.js` | Punto de entrada de la página principal. |

Los scripts de `index.html` utilizan `defer` y se declaran en orden de dependencia: modelos, datos, servicios, interfaz y, finalmente, `main.js`. Los paneles internos cargan primero `dashboard.js` y después su vista específica.

## Flujo de consulta del catálogo

```text
Usuario abre index.html
        |
        v
main.js inicia la página
        |
        v
catalogo.js ejecuta CargarCatalogo()
        |
        v
apiCliente.Obtener('/api/Platos')
        |
        v
API REST de VidaBella
        |
        v
SQL Server
        |
        v
catalogo.js combina DTO + metadatos visuales
        |
        v
menu.js renderiza tarjetas e imágenes
```

## Flujo de cuenta

```text
Formulario de registro / inicio de sesión
        |
        v
interfaz/cuenta.js
        |
        v
servicios/cuentaServicio.js
        |
        v
servicios/api.js (ApiCliente)
        |
        v
POST /api/Usuarios o POST /api/Auth/login
```

## Flujo de reserva

```text
Formulario de reserva
        |
        v
Modelo Reserva y validaciones
        |
        v
servicios/reservaServicio.js
        |
        +--> GET /api/Mesas
        |
        +--> GET /api/Reservas
        |
        v
Seleccionar mesa disponible
        |
        v
POST /api/Reservas
        |
        v
API REST / SQL Server
```

## Convenciones

- Mantener una responsabilidad principal por archivo.
- Mantener la indentación de cuatro espacios y nombres descriptivos.
- Comentar el propósito de cada módulo y de los bloques principales sin comentar instrucciones obvias.
- Evitar estilos en línea: la presentación se define en CSS mediante clases.
- Mantener las animaciones comunes en `css/animaciones.css`.
- Evitar duplicar peticiones HTTP en los archivos de interfaz.
- No escribir los platos directamente en el HTML: el catálogo se obtiene desde la API y se complementa con metadatos visuales.
- No modificar controladores, servicios, DTO ni configuración de C# desde una tarea de frontend sin coordinarlo con el responsable de la API.
- Ejecutar las pruebas y revisar el diff antes de realizar un commit.

## Alcance

Esta reorganización afecta únicamente a la presentación, estructura de archivos y plantillas del frontend. No cambia endpoints, DTO, controladores, servicios de C# ni el esquema de SQL Server.
