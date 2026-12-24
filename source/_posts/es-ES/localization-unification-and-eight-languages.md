---
title: Unificación terminológica, mejora de cinco idiomas y expansión a ocho en el Kit de planos ferroviarios
date: 2026-12-24 00:00:00
lang: es-ES
tags:
  - Kit de planos ferroviarios
  - Localización
  - Actualización
---

En los últimos tiempos hemos completado dos grandes iniciativas de localización en todo el Kit de planos ferroviarios. En primer lugar, completamos, unificamos y pulimos los cinco idiomas de interfaz existentes (chino simplificado, chino tradicional de Hong Kong, inglés, japonés y coreano) en torno a un glosario público común. Sobre esa base, ahora añadimos soporte para francés, español y ruso en todas nuestras aplicaciones y en el blog, llevando el conjunto a ocho idiomas.

<!-- more -->

---

## 1. ¿Por qué unificar la terminología y pulir los cinco idiomas primero?

A medida que el Kit de planos ferroviarios creció hasta abarcar el portal principal, el Generador de planos ferroviarios, el Dibujante de planos ferroviarios, el Diseñador del dibujante de planos ferroviarios, la Galería del dibujante de planos ferroviarios, la Paleta, las Plantillas del generador de planos ferroviarios, el Anunciador ferroviario, el Generador de señalética ferroviaria y el Blog, las traducciones mantenidas por separado en cada repositorio fueron divergiendo:

- **Nombres inconsistentes para el mismo concepto**: una misma función podía aparecer con etiquetas distintas entre aplicaciones o incluso dentro de ventanas diferentes; a veces se mezclaban las líneas ferroviarias con los segmentos geométricos y los nombres de producto alternaban entre siglas antiguas (`RMG`, `RMP`) y nombres completos.
- **Textos faltantes y errores históricos**: las interfaces en japonés y coreano tenían aún textos sin traducir en inglés, además de algunas traducciones literales o automáticas poco naturales.
- **Claves duplicadas y obsoletas**: el vocabulario común se repetía en varios repositorios mientras permanecían claves de funciones ya retiradas.

Antes de incorporar nuevos idiomas, consolidamos la base en todos los repositorios:

1. **Completar las traducciones en japonés y coreano y eliminar claves en desuso**: se rellenaron los textos faltantes en cada aplicación y se retiraron las claves obsoletas para facilitar el mantenimiento.
2. **Publicar un glosario de localización común**: creamos en la Wiki de GitHub el [Glosario de localización (Localization Glossary)](https://github.com/railmapgen/railmapgen.github.io/wiki/Localization-Glossary), tomando el chino simplificado como ancla semántica para separar los términos polisémicos.
3. **Expandir los nombres completos y centralizar el vocabulario compartido**: sustituimos las siglas sueltas en la interfaz por nombres completos localizados y concentramos los términos comunes, nombres de producto y suscripciones en `@railmapgen/rmg-translate`.

Los principios principales y ejemplos representativos de esta revisión son los siguientes:

| Idioma | Principios de unificación | Ejemplos representativos |
|---|---|---|
| Chino simplificado (`zh-Hans`) | Ancla semántica común; separación de términos polisémicos según el contexto | `Line` separado en línea ferroviaria (`线路`), segmento (`线段`), línea de texto (`行`) y trazo (`描边`); `Translate` en traslación (`平移`) frente a traducción (`翻译`); `Style` en estilo general (`风格`) frente a estilo local (`样式`) |
| Chino tradicional (`zh-Hant`, Hong Kong) | Uso habitual de Hong Kong, distinción estricta entre «綫» y «線» y eliminación de caracteres simplificados | «綫» para términos ferroviarios (`路綫`, `共綫`, `路綫圖`) y «線» para geometría y línea de tiempo (`線段`, `時間線`); estandarización de `轉乘`, `產生器`, `月台`, `上載` y `闊度` |
| Japonés (`ja`) | Prioridad a los kanjis manteniendo katakanas naturales y eliminando calcos chinos literales | Términos unificados en kanji (`調色板`, `線分`, `描画領域`, `乗降場`) junto con katakanas naturales (`ログイン`, `サイト`, `フィルター`) |
| Coreano (`ko`) | Prefijo de producto `철도`, romanización oficial de ciudades chinas y corrección de errores históricos | Ciudades unificadas (`상하이`, `베이징`, `광저우`); corrección de `Dominant baseline` (de `바셀린` a `기준선`) |
| Inglés (`en`) | Mayúscula inicial de oración (*Sentence case*), ortografía británica de referencia y nombres completos | Consistencia en `colour`, `centre` y `grey`, sustituyendo siglas sueltas por nombres completos |

---

## 2. De cinco a ocho idiomas: francés, español y ruso

Con el glosario común y el paquete compartido ya consolidados, ampliar a tres nuevos idiomas europeos dejó de ser una traducción puntual para convertirse en un proceso sistemático. Extendimos el glosario, `@railmapgen/rmg-translate`, el blog y las nueve aplicaciones orientadas al usuario al francés (`fr`), español (`es`) y ruso (`ru`).

Tres criterios guiaron este despliegue:

- **Localización completa de productos y suscripciones**: el conjunto se denomina *Boîte à outils de plans ferroviaires* (francés), *Kit de planos ferroviarios* (español) y *Набор для схем линий* (ruso). Las suscripciones conservan el sentido de señalización ferroviaria: *Voie libre* / *Vía libre* / *Путь свободен* y *Arrêt et avance* / *Parada y avance* / *Остановка и следование*.
- **Distinciones semánticas coherentes**: en los tres idiomas nuevos se mantiene la separación entre línea ferroviaria y segmento geométrico (*Ligne* / *Segment*, *Línea* / *Segmento*, *Линия* / *Сегмент*), así como entre traslación de coordenadas y traducción lingüística.
- **Cuidar el código y la experiencia más allá de los archivos JSON**:
  - **Selector de idioma localizado y dinámico**: el botón del menú se adapta ahora al idioma activo (`语言` / `語言` / `Language` / `言語` / `언어` / `Langue` / `Idioma` / `Язык`) y las aplicaciones obtienen dinámicamente la lista de idiomas desde `@railmapgen/rmg-translate`.
  - **Formatos locales y documentación**: añadimos las locales de `date-fns` en la Paleta y las Plantillas del generador de planos ferroviarios, adaptamos el formato de fecha europeo/ruso y la ordenación localizada en el Dibujante de planos ferroviarios, e incorporamos tutoriales completos en francés, español y ruso en el Generador de señalética ferroviaria.
  - **Revisión transversal de calidad**: auditamos miles de claves en las nueve aplicaciones para verificar la paridad de claves, los marcadores (`{{var}}` y etiquetas enriquecidas), la coherencia de los puntos suspensivos (`...` / `…`), la concordancia gramatical en francés y las declinaciones en ruso.

Resumen general del despliegue en ocho idiomas:

| Componente / Aplicación | Alcance de la actualización | Aspectos destacados |
|---|---|---|
| Paquete compartido (`@railmapgen/rmg-translate` 3.6.0) | Vocabulario base, metadatos de idioma y nombres completos en 8 idiomas | Fuente única que habilita menús de idiomas dinámicos |
| Portal principal (`railmapgen.github.io`) | Interfaz y navegación en francés, español y ruso | Selector de idioma localizado para cuenta, suscripciones y ajustes globales |
| Aplicaciones de creación (Generador, Dibujante, Diseñador) | Traducción completa de 260 / 1.088 / 701 claves a los tres nuevos idiomas | Ordenación localizada, respaldo de herramientas y fechas europeas/rusas en el Dibujante |
| Herramientas complementarias y bibliotecas (Paleta, Plantillas, Galería, Anunciador, Señalética) | Soporte completo de interfaz en 8 idiomas | Locales `date-fns` en Paleta y Plantillas; menús dinámicos; tutoriales en 3 idiomas en Señalética |
| Blog y glosario (`rmt-blog` y Wiki de GitHub) | Blog ampliado a francés, español y ruso; glosario extendido a 8 idiomas | Referencia común para futuros artículos y colaboraciones |

---

## 3. Qué cubre (y qué no cubre) esta actualización

Para dejar claros los límites del cambio:

- **Incluido**: todas las interfaces de usuario, paneles de configuración, ventanas emergentes, tutoriales del Generador de señalética ferroviaria, terminología compartida y artículos del blog.
- **No modificado en esta actualización**: los nombres de obras enviadas por la comunidad en la Galería del dibujante de planos ferroviarios, los catálogos de ciudades y líneas de la Paleta y las Plantillas, las voces de síntesis del Anunciador ferroviario ni el contenido propio de los estilos de señalética de cada ciudad. Estos datos regionales mantienen su estructura actual.

---

## 4. Ayúdanos a seguir mejorando

La terminología ferroviaria y de diseño vectorial tiene muchos matices regionales. El glosario completo en ocho idiomas está disponible públicamente en la Wiki de GitHub:

[Glosario de localización del Kit de planos ferroviarios](https://github.com/railmapgen/railmapgen.github.io/wiki/Localization-Glossary)

Si encuentras alguna expresión poco natural, ambigua o un término ferroviario más habitual en tu idioma, te invitamos a abrir un issue o un pull request en el repositorio correspondiente. ¡Gracias a toda la comunidad por su apoyo y felices creaciones!
