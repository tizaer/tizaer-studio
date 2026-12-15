====================================================================
TIZAER STUDIO — GUÍA RÁPIDA DE ARCHIVOS Y CATÁLOGO DINÁMICO
====================================================================

1. ESTRUCTURA DE ARCHIVOS:
   - index.html : Estructura principal con pantalla inicial de bienvenida
                  ("Entrar en Tizaer Studio" + logo PNG + efecto desvanecer),
                  catálogo, laboratorio de personalización y modal de encargo.
   - style.css  : Estilos Cyber-Streetwear en negro y azul (#0032E7), pantalla
                  de bienvenida azul + negro con transición de desvanecido y
                  diseño adaptable a móvil y escritorio.
   - script.js  : Control de pantalla inicial con desvanecido suave, carga
                  automática de prendas en assets/, guía de tallas (XS-XXL),
                  referencia única por envío a WhatsApp (nunca repetida),
                  envío directo a WhatsApp con enlace de la prenda ("Prendra:")
                  y cálculo automático a +7 días.
   - assets/    : Carpeta para logo-tizaer.png, tus imágenes de catálogo,
                  favicon.jpg y la subcarpeta assets/carrusel/.
   - assets/carrusel/ : Subcarpeta dentro de assets/ para las fotos del carrusel.

2. LOGO DE BIENVENIDA (PNG):
   - Coloca el logo de tu tienda en:
       assets/logo-tizaer.png
   - Al cargar la página se muestra primero la pantalla de bienvenida en
     azul (#0032E7) y negro con el logo PNG y el botón
     "Entrar en Tizaer Studio". Al pulsarlo, se desvanece suavemente para
     revelar la página completa.

3. CARRUSEL (CARPETA DENTRO DE assets/):
   - Coloca las fotos del carrusel dentro de una subcarpeta dentro de
     assets/, por ejemplo:
       assets/carrusel/
   - Se mostrarán hasta 6 imágenes ubicadas en assets/carrusel/ (ej.
     assets/carrusel/IMG.Oversize-01.jpg o assets/carrusel/slide-01.jpg).

4. NOMENCLATURA DE IMÁGENES EN assets/:
   - Producto base:
       IMG.Oversize-01.jpg
       IMG.Boxyfit-01.jpg
       IMG.Slimfit-01.jpg
       IMG.Hoodie-01.jpg
       IMG.Pullover-01.jpg
       IMG.Monos-01.jpg
   - Producto nuevo del mismo corte (-02, -03, ...):
       IMG.Oversize-02.jpg
   - Variantes de color y múltiples fotos por color:
       IMG.Oversize-01-Blanco1.jpg
       IMG.Oversize-01-Blanco2.jpg
       IMG.Oversize-01-Negro1.jpg
   - Precio personalizado en el nombre (BCV o USD):
       IMG.Oversize-01-Blanco1-22BCV.jpg
       IMG.Hoodie-01-Negro1-45USD.jpg

5. CONFIGURACIÓN DE WHATSAPP:
   Edita la línea 2 de script.js:
       const WHATSAPP_NUMBER = "584226007017";
====================================================================
