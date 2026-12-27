# miCatalogo

**Tienda online y sistema de gestión para negocios de comidas, en un solo lugar.**

### [Ver el sitio: micatalogo.website](https://micatalogo.website)

[![Recorrido completo por miCatalogo, en 7 minutos](img/poster-recorrido.webp)](https://youtu.be/ijOcuNFNLCU)

[Funciones](https://micatalogo.website/#funciones) · [Preguntas frecuentes](https://micatalogo.website/#preguntas) · [Contacto](https://micatalogo.website/#contacto)

### Videos en YouTube

- [Presentación corta (1:35)](https://youtu.be/JFoKJkURR4c)
- [Recorrido completo (7:08)](https://youtu.be/ijOcuNFNLCU)

## El problema

En un negocio de comidas los pedidos llegan por WhatsApp, por teléfono y en el mostrador. Mientras tanto hay que cocinar, cobrar, comprar insumos y saber si el negocio gana dinero. Cuando eso vive en cuadernos, chats y planillas, es fácil que algo se pierda.

## La solución

miCatalogo reúne la tienda y la gestión, y sigue cada pedido de punta a punta:

1. **El cliente pide desde el celular.** Ve los productos, arma el carrito y elige retiro o envío, día y hora. Si pide envío, marca el punto en el mapa y el sistema calcula el costo según la zona.
2. **La cocina ve qué preparar y para cuándo.** El pedido aparece en un tablero, con su guía de preparación y las cantidades ya multiplicadas.
3. **El cliente sigue el estado** desde su celular y recibe un correo en cada paso.
4. **El negocio registra el cobro**, entero o en partes, y ve cuánto costó el pedido y qué margen dejó.

| La tienda | La cocina |
|---|---|
| <img src="img/tienda.webp" alt="Catálogo en el celular" height="380"> | <img src="img/cocina.webp" alt="Tablero de la cocina" width="560"> |

## Qué incluye

| Área | Funciones |
|---|---|
| **Tienda** | Categorías, combos, carrito que se puede enviar por WhatsApp sin crear una cuenta, cupones y horarios de atención |
| **Pedidos** | Web, mostrador y teléfono en el mismo sistema, precio para comercios y descuento manual con motivo |
| **Cocina** | Tablero, vista de horarios, guía con recetas y etiquetas de vencimiento |
| **Dinero** | Cobros parciales, lista de lo que falta cobrar, caja, compras y cuenta corriente de proveedores |
| **Clientes** | Historial, preferencias, cupones de fidelidad y descuentos automáticos |
| **Envíos** | Zonas dibujadas en el mapa, cada una con su costo. Se pueden suspender o desactivar |
| **Comprobantes** | Pedido, remito, comprobante de pago y etiquetas en PDF, con papel configurable y vista previa |
| **Estadísticas** | Ventas, horarios, productos, márgenes y compras, con descarga en PDF |
| **Equipo** | Cuentas por persona, roles a medida y registro de quién hizo cada cosa |
| **Marca** | Logo, colores y tipografías que se aplican en la tienda, el panel, los correos y los PDF |

**Lo que no hace:** no controla stock, no emite facturas fiscales y no cobra online. El costo de cada producto se carga a mano.

## Cómo está hecho

El sistema es una aplicación web con **Java 21, Spring Boot 4.1, Thymeleaf, Tailwind CSS y PostgreSQL**. Está organizado como un monolito modular con arquitectura hexagonal, versiona su base de datos con Flyway y tiene más de 2.400 tests automatizados. Cada negocio tiene su propia instalación y su propia base de datos.

## Qué hay en este repositorio

Este repositorio contiene **el sitio de presentación**, no el código del sistema, que es privado. El sitio es estático, y no usa cookies, analítica ni recursos de terceros. Cómo verlo, cambiarlo y publicarlo: [MANTENIMIENTO.md](MANTENIMIENTO.md).

Las capturas y los videos muestran el sistema real, con datos de demostración.

## Autor

**Nahuel Thomas Pedernera Theisen**, Cerro Azul, Misiones, Argentina.

[Portfolio](https://portfolio-inky-rho-77.vercel.app) · [LinkedIn](https://linkedin.com/in/nahuel-pedernera-theisen) · [GitHub](https://github.com/HeikyuDev) · [WhatsApp](https://wa.me/5493764658115)

Créditos de voz, música, fotos y mapas: [CREDITOS.txt](CREDITOS.txt).
