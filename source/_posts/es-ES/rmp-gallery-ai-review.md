---
title: Uso de agentes de IA para acelerar la revisión de recursos en la Galería del dibujante de planos ferroviarios
date: 2026-06-07 00:00:00
lang: es-ES
tags:
  - Dibujante de planos ferroviarios
  - Galería
  - IA
---

La Galería del dibujante de planos ferroviarios sigue creciendo gracias al apoyo de cada colaborador. Las nuevas ciudades, las nuevas líneas y las obras actualizadas hacen más completa la biblioteca de recursos y ayudan a más usuarios a empezar a dibujar a partir de plantillas existentes.

<!-- more -->

Sin embargo, la revisión de recursos siempre ha requerido mucho tiempo y atención. Una propuesta no puede fusionarse solo porque parezca lo bastante cercana. Debe comprobarse frente al plano oficial de la red, incluidos nombres de estación, grafías en inglés, sentidos de recorrido, estado de apertura y fiabilidad de los enlaces de referencia. A veces también hay que revisar en orden cronológico varias incidencias de actualización de una misma ciudad. Como el tiempo de los mantenedores es limitado, muchas propuestas no podían revisarse de inmediato y se iban acumulando.

Recientemente, al volverse más capaces los agentes de IA, empezamos a aplicar una nueva forma de gestionar este trabajo. Organizamos un Procedimiento Operativo Estándar (SOP) de revisión de recursos para la Galería del dibujante de planos ferroviarios y comenzamos a pedir apoyo a agentes de IA siguiendo ese proceso: construir la cola por ciudad, recopilar incidencias, pull requests, enlaces de referencia y planos actualizados, compararlos con planos oficiales, identificar diferencias verificables y redactar conclusiones y respuestas de revisión.

Esto no reduce el estándar de revisión ni omite la confirmación humana. El valor de los agentes de IA reside en realizar de manera más consistente comprobaciones repetitivas, detalladas y fáciles de pasar por alto. Cada conclusión debe señalar, siempre que sea posible, una línea, un tramo, un nombre de estación o un problema de referencia concreto. Las acciones finales como fusionar, cerrar o eliminar ramas siguen ocurriendo solo tras confirmación explícita conforme al Procedimiento Operativo Estándar.

A continuación se muestran las estadísticas recientes de las propuestas de recursos revisadas con ayuda de agentes de IA.

![Resumen de revisión de recursos de la Galería del dibujante de planos ferroviarios](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-summary.en-US.png)

Las estadísticas cubren del 1 de mayo de 2026 al 7 de junio de 2026 e incluyen únicamente incidencias de envío de recursos tituladas `Resources: New work of <city>` o `Resources: Update work of <city>`. Se excluyen las incidencias de donación. El número de incidencias representa las propuestas de obras gestionadas, mientras que el número de pull requests representa artefactos generados por bot durante el proceso; ambas cifras no deben sumarse.

Durante este periodo se gestionaron 101 incidencias de recursos: 74 actualizaciones de recursos existentes y 27 nuevas propuestas. También hubo 112 pull requests relacionadas, de las cuales 28 se fusionaron y 84 se cerraron o quedaron sin fusionar. El número de pull requests supera al de incidencias porque algunas cadenas de revisión requieren reconstruir artefactos del bot, gestionar duplicados o cerrar pull requests tras revisiones fallidas.

![Resultados de revisión de pull requests](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-pull-request-outcomes.en-US.png)

El gráfico de pull requests se muestra por separado porque describe artefactos generados por bot, no propuestas adicionales de recursos.

![Volumen semanal de revisión](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-weekly.en-US.png)

La mayor parte del trabajo tuvo lugar entre finales de mayo y principios de junio. La semana con mayor actividad fue del 18 al 24 de mayo, con 43 incidencias de recursos cerradas y 51 pull requests gestionadas.

![Resultados de revisión de incidencias](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-issue-outcomes.en-US.png)

De las 101 incidencias de recursos, 28 pasaron o se fusionaron, 49 requirieron correcciones por parte de los colaboradores, 13 se cerraron porque ya existía una versión mejor, 5 fueron envíos duplicados y un pequeño número presentó contenido o formato no válido.

«Necesita correcciones» fue el grupo mayoritario. Al examinar esas incidencias más de cerca, la mayoría de los rechazos se debieron a errores de detalle verificables y no a preferencias subjetivas.

![Principales motivos de cierre en incidencias que requieren correcciones](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-need-fixing-primary-reasons.en-US.png)

Al asignar un motivo principal de cierre a cada incidencia que requiere correcciones, los problemas de texto —como nombres de estación, nombres en inglés y numeración— representan la mayor parte. Entre los ejemplos habituales se encuentran erratas en nombres de estación, nombres en inglés que no coinciden con los planos oficiales y números de línea o textos de leyenda incorrectos.

La segunda categoría principal corresponde a enlaces de referencia no válidos o fuera de alcance. Algunas propuestas empleaban planos no oficiales, páginas mantenidas individualmente o enlaces que no cubrían la actualización enviada. Para los recursos de la galería, las referencias deben ser lo bastante fiables como para comprobar que la obra coincide con la información oficial.

Estos datos también recuerdan que la propuesta más útil no es simplemente la que «se parece más», sino la que explica claramente qué ha cambiado y aporta fuentes fiables para demostrarlo. Detalles como nombres de estación, grafías en inglés, números de línea, estado aún no inaugurado y etiquetas de transbordo suelen ser los puntos que con más frecuencia requieren correcciones.

![Ciudades con mayor actividad de revisión](/rmt-blog/images/rmp-gallery-review-2026/rmp-gallery-ai-gent-top-cities.en-US.png)

Entre las ciudades con mayor concentración de revisiones figuraron Chongqing, Guangdong Intercity, Hangzhou, Jinan, Dubái, Kaohsiung, Cantón, Jinhua-Yiwu-Dongyang, Shenzhen y París. Algunas ciudades recibieron varias incidencias de actualización en poco tiempo, por lo que la revisión en cola resulta clave para evitar que envíos de la misma ciudad se sobrescriban o dupliquen entre sí.

Si planeas enviar un recurso nuevo o actualizar uno existente para la Galería del dibujante de planos ferroviarios, consulta primero el Procedimiento Operativo Estándar (en chino):

[Procedimiento Operativo Estándar de revisión y gestión de incidencias de actualización de recursos](https://github.com/railmapgen/rmp-gallery/blob/main/docs/resources-issue-review-sop-zh.md)

El documento explica qué incidencias cubre, cómo se gestionan las colas por ciudad, qué casos pueden aprobarse, cuáles requieren correcciones, cuándo deben reconstruirse los artefactos del bot y cómo se utilizan las respuestas y etiquetas de revisión. Conocer el proceso ayuda a enviar propuestas de forma más eficiente y reduce los rechazos por referencias poco claras, detalles de estación o alcance de actualización.

Gracias por apoyar la Galería del dibujante de planos ferroviarios. Con un Procedimiento Operativo Estándar más claro y la ayuda de agentes de IA, esperamos mantener la calidad de revisión mientras reducimos el trabajo pendiente más rápido y aceptamos obras más fiables y de mayor calidad.
