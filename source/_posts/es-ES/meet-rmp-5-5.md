---
title: ¡Conoce Dibujante de planos ferroviarios 5.5!
date: 2026-06-16 00:00:00
lang: es-ES
tags:
  - Dibujante de planos ferroviarios
  - Actualización
---

¡Ya está aquí Dibujante de planos ferroviarios 5.5! Esta actualización se centra en un trazado de líneas más libre, una composición de estilos más flexible, herramientas favoritas, atributos específicos reutilizables y un nuevo conjunto de distintivos de línea y estilos regionales para agilizar la edición de planos complejos.

<!-- more -->

---

## 🧭 Segmentos de ángulo arbitrario

La nueva «Ruta de ángulo arbitrario» te permite definir por separado los ángulos inicial y final, y luego ajustar los desplazamientos de inicio/fin y las esquinas redondeadas. Resulta muy útil para trazar curvas que no se limitan a 45°, 90° u otras direcciones fijas, de modo que los recorridos sigan con mayor fidelidad el plano de referencia.

<video src="/rmt-blog/images/rmp-5-5/ray-guided-line.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🧱 Estilo de segmento genérico

El nuevo «Estilo genérico» permite construir un estilo de segmento a partir de varias capas apiladas. Cada capa puede tener su propio color, ancho, opacidad, forma de extremo, longitud de guion y longitud de espacio. Además, las capas se pueden copiar, reordenar o quitar, lo que facilita crear rutas especiales, líneas de leyenda o esquemas visuales temporales.

<video src="/rmt-blog/images/rmp-5-5/generic-line-style.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## ⭐ Herramientas favoritas

El panel izquierdo de herramientas ahora admite favoritos. Puedes marcar como favoritos los estilos de segmento, estaciones y nodos diversos más usados, y filtrarlos con «Mostrar solo favoritos» para ahorrar tiempo al buscar en listas largas.

<video src="/rmt-blog/images/rmp-5-5/favorite-tools.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🎛️ Iconos de vista previa de estilos de segmento

La lista de estilos de segmento ahora muestra iconos de vista previa generados a partir de los estilos reales. Antes de elegir un estilo ya puedes ver su aspecto visual, algo especialmente útil en redes con muchos estilos como Londres, JR East, MTR y ferrocarriles interurbanos.

![Iconos de vista previa de estilos de segmento](/rmt-blog/images/rmp-5-5/line-style-icons.png)

---

## 📋 Copiar y pegar atributos específicos

El menú contextual incluye ahora «Copiar atributos específicos» y «Pegar atributos específicos». Entre estaciones del mismo tipo, nodos diversos del mismo tipo o segmentos con el mismo estilo, puedes reutilizar únicamente los atributos específicos sin cambiar nombres, posiciones ni otra información básica.

<video src="/rmt-blog/images/rmp-5-5/copy-paste-specific-attrs.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🔗 Seleccionar segmentos conectados con el mismo estilo

Haz doble clic en un segmento para seleccionar todos los segmentos conectados que compartan el mismo estilo. Cuando necesites ajustar el estilo, el orden de capas o los atributos de un tramo continuo, ya no tendrás que seleccionar segmento por segmento.

<video src="/rmt-blog/images/rmp-5-5/select-connected-lines.mp4" autoplay loop muted playsinline style="max-width: 100%;"></video>

---

## 🚅 Estilo Shinkansen

El nuevo estilo JR East Shinkansen dibuja recorridos con detalles de flechas direccionales. Admite los tipos de ruta habituales y puede combinarse con decoraciones de terminal.

![Estilo Shinkansen](/rmt-blog/images/rmp-5-5/shinkansen.png)

---

## 🚉 Decoraciones de terminal de JR East

El estilo monocromo de JR East y el estilo monocromo de JR East con trama cruzada ahora admiten ajustes de decoración de terminal. Puedes elegir indicaciones como «Terminal» u «Otra sección de línea», y especificar si la decoración aparece al inicio o al final del segmento.

![Decoración de terminal JR East 1](/rmt-blog/images/rmp-5-5/jr-east-terminal-decoration-1.png)

![Decoración de terminal JR East 2](/rmt-blog/images/rmp-5-5/jr-east-terminal-decoration-2.png)

---

## 🚇 Distintivo de línea del Metro de Londres

El nuevo nodo de distintivo de línea del Metro de Londres admite distintivos de línea habituales y distintivos de recorrido a pie. Los distintivos pueden incluir nombre de línea, destino a pie y distancia, y se pueden apilar varios elementos para notas e información de transbordo al estilo de Londres.

![Distintivo de línea del Metro de Londres](/rmt-blog/images/rmp-5-5/london-tube-line-badge.png)

---

## 🏙️ Distintivos del Transporte Ferroviario de Wuhan

Se ha añadido el nodo de distintivo de línea del Transporte Ferroviario de Wuhan, y las estaciones de transbordo de Wuhan ahora admiten iconos para tres o más líneas además de información de transbordo editable. Los planos de estilo Wuhan pueden presentar ahora de forma más completa números de línea y símbolos de transbordo.

![Distintivos del Transporte Ferroviario de Wuhan](/rmt-blog/images/rmp-5-5/wuhan-rt-badges.png)

---

## 🚏 Iconos de instalaciones de Shenzhen

Hay nuevos iconos de instalaciones de Shenzhen disponibles para estaciones ferroviarias, ferrocarril interurbano, ferris, tranvías y aeropuertos, lo que facilita mostrar más conexiones de transporte en planos de Shenzhen.

![Iconos de instalaciones de Shenzhen](/rmt-blog/images/rmp-5-5/shenzhen-facilities.png)

---

## ✨ Otras mejoras

- Se han refactorizado la estructura de datos y la lógica de cálculo de rutas de segmento, haciendo más estables los desplazamientos, trazos, contornos y esquinas redondeadas.
- Ahora se pueden crear estaciones con nombres vacíos, útil para completar los nombres más adelante o bocetar planos sin nombres de estación.
- Los nombres de estación ahora se pueden arrastrar directamente a una posición personalizada.
- Los campos de coordenadas de nodo son más robustos y los valores no válidos ya no se escriben directamente en el proyecto.
- Se han actualizado los iconos de instalaciones de Shanghái 2024.
- El estilo del Ferrocarril Interurbano de Guangdong ahora cuenta con una opción de color gris.
- Los distintivos de línea del Metro de Guangzhou ahora admiten el recuadro de línea estilo APM.
- Se han actualizado y reposicionado los iconos de transbordo del Metro de Pekín.
- Las estaciones de transbordo del Metro de Changsha ahora incluyen una opción para invertir colores, junto con correcciones en la posición del nombre de estación.
- Se han mejorado el arrastre del lienzo, el zoom, el arrastre de nodos, las líneas de cuadrícula y el resaltado de elementos seleccionados, con interacciones más fluidas en panel táctil y móvil.
- Se han mejorado la limpieza al exportar imágenes y SVG y la compatibilidad con Safari, corrigiendo la exportación de lienzos vacíos, opciones de atribución y casos especiales de rutas SVG.
