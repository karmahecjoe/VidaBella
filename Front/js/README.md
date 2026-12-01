# Organización de JavaScript — BuenaVida

El JavaScript se divide por responsabilidades. Los archivos mantienen sus rutas porque las páginas los cargan como scripts clásicos y comparten funciones globales.

| Carpeta / archivo | Responsabilidad |
|---|---|
| `modelos/` | Clases y validaciones de las entidades usadas en el frontend. |
| `datos/` | Metadatos visuales del catálogo y traducciones. |
| `servicios/` | Cliente HTTP, almacenamiento de preferencias, cuenta y reservas. |
| `interfaz/` | Eventos, renderizado de componentes y respuesta a acciones del usuario. |
| `vistas/` | Código exclusivo de administrador, chef y mesero. |
| `main.js` | Punto de entrada que inicializa y conecta la página principal. |
| `dashboard.js` | Validación de acceso y utilidades comunes de los paneles internos. |

## Orden de carga de `index.html`

1. `modelos/modelos.js`
2. `datos/catalogo.js` y `datos/traducciones.js`
3. `servicios/almacenamiento.js`, `servicios/api.js`, `servicios/cuentaServicio.js` y `servicios/reservaServicio.js`
4. Los módulos de `interfaz/`
5. `main.js`

Los scripts usan `defer`, por lo que el navegador interpreta el HTML antes de ejecutarlos y respeta el orden de declaración.

## Paneles internos

Cada panel carga primero `dashboard.js` y después su archivo específico:

- `vistas/admin.js`
- `vistas/chef.js`
- `vistas/mesero.js`

La lógica compartida no se duplica en cada vista. Los estilos de presentación se mantienen en CSS, no dentro de las plantillas HTML generadas por JavaScript.

## Convenciones

- Mantener una responsabilidad principal por archivo.
- Utilizar nombres descriptivos y una indentación uniforme de cuatro espacios.
- Comentar la función de cada módulo y los procesos que requieren contexto.
- Evitar estilos en línea; utilizar clases CSS con nombres relacionados con el componente.
- No cambiar endpoints ni reglas de negocio desde una tarea de organización visual.
