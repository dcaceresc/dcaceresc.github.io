# Tres direcciones para el portafolio de Diego Cáceres

## Objetivo

Ayudar a un equipo de contratación a entender el perfil Full Stack .NET de Diego, revisar proyectos concretos y encontrar cómo contactarlo. Son propuestas de diseño, no una implementación del sitio. Las tres usan contenido real y cambian la estructura, no solamente el color.

No se detectó un sistema de diseño propio: las fuentes actuales importan Tailwind/Flowbite y utilizan grises y azul. Las paletas siguientes son propuestas nuevas, no tokens ya existentes. No se sustituye ningún archivo de producción.

## Referencias consultadas

Investigación realizada mediante búsqueda pública en GitHub (`personal website portfolio stars:>200`) y lectura del HTML público actual de cuatro sitios; todos respondieron HTTP 200. No se realizó una auditoría visual completa de esos sitios ni se copiaron sus recursos, CSS o identidad.

| Referencia | Observación comprobada | Idea que se puede adaptar, sin copiar |
| --- | --- | --- |
| [Brittany Chiang](https://brittanychiang.com/) | Navegación About/Experience/Projects/Writing, rol Frontend Engineer y descripción centrada en experiencias accesibles. | Conectar identidad, trayectoria y pruebas de trabajo en una lectura técnica consistente. |
| [Lee Robinson](https://leerob.com/) | Presentación breve «Developer and writer», notas y artículos como contenido principal. | Reducir el ruido y dar protagonismo a tipografía, escritura y enlaces específicos. |
| [Rauno Freiberg](https://rauno.me/) | Presentación como interaction designer y accesos a Craft, Projects y Field Notes. | Organizar la identidad alrededor del trabajo y el cuidado de las interacciones. |
| [Josh W. Comeau](https://www.joshwcomeau.com/) | Artículos/tutoriales, categorías y separación clara del contenido de aprendizaje. | Crear jerarquía legible y categorías reconocibles para navegar el contenido. |

La búsqueda también encontró repositorios públicos como [mldangelo/personal-site](https://github.com/mldangelo/personal-site), [varadbhogayata/varadbhogayata.github.io](https://github.com/varadbhogayata/varadbhogayata.github.io) y [soumyajit4419/Portfolio](https://github.com/soumyajit4419/Portfolio). Se usan como contexto del panorama, no como sitios auditados ni plantillas a reutilizar.

## Contenido común y límites

- Identidad: **Diego Cáceres · Ingeniero Civil Informático · Desarrollador Full Stack .NET**.
- Mensaje: desarrollo y mantenimiento con .NET y Angular; experiencia en sistemas académicos, clínicos e integración de datos.
- CTA principal: explorar proyectos. Secundario: llegar a contacto dentro del prototipo.
- Contacto público: `diego.caceres.c@gmail.com` (texto seleccionable, sin formulario ficticio ni envío de datos).
- Proyectos: FakeGundamWikiAPI (.NET 10, API REST didáctica); Esquema (Go, SQL Server/MySQL/PostgreSQL); SPPB Exam (Angular/Ionic/Capacitor, apoyo a evaluación física); Pulso (Go/Soloist/Spotify Web API, requiere Premium); Buzón (Go/Bubble Tea, correo y Google Chat en terminal).
- En desarrollo: BuscaTuHobby (.NET 10/Angular, comparación de precios de Gunplas/maquetas), DeckHub (Laravel, mazos TCG), TCG4Fun (Next.js/React/Supabase/PostgreSQL/Drizzle, secundario).
- Trayectoria: Universidad de Chile/FEN, octubre 2021–Actualidad según el sitio; Hospital Clínico Universidad de Chile, agosto 2015–septiembre 2021. No calcular años ni actualizar empleo sin evidencia.
- Conectar habilidades con proyectos; no porcentajes de dominio, estrellas, usuarios, métricas, premios, clientes, disponibilidad inmediata ni promesas clínicas o de publicación.
- No inventar capturas reales. Los gráficos propios, si se incluyen, deben ser claramente diagramas o vistas conceptuales.

## 01 · Editorial claro

**Archivo:** `01-editorial.html` · **Viewport de comparación:** 1440 × 1100.

Composición tipográfica, fondo claro cálido, tinta oscura y acento azul; títulos con una serif de sistema y texto con sans de sistema. Cabecera horizontal en lugar de sidebar. Identidad y propuesta de valor asimétricas, proyectos como índice editorial con separadores y numeración discreta, experiencia y escritura en bloques legibles. Destacar tres o cuatro casos sin convertir todo en tarjetas. Incluir los proyectos en desarrollo como grupo secundario claramente rotulado.

**Ventaja:** facilita entender rápido el perfil y deja respirar los textos. **Costo:** menos protagonismo visual para interfaces de producto. **Referencia conceptual:** lectura e identidad de Lee Robinson; jerarquía de contenido de Josh W. Comeau.

## 02 · Ingeniería con evidencia

**Archivo:** `02-engineering.html` · **Viewport de comparación:** 1440 × 1100.

Fondo azul pizarra oscuro, acento cian/menta legible, sans y mono de sistema. Rail de identidad/índice en escritorio y navegación superior reorganizada en móvil, sin encoger la sidebar. Casos con objetivo, tecnología y límites, trayectoria conectada con el trabajo. Una representación conceptual de capas/contratos puede dar contexto al backend, sin fingir una captura de un producto. Secciones nativas `details` pueden mostrar información adicional real.

**Ventaja:** transmite profundidad técnica y relaciona capacidades con pruebas concretas. **Costo:** mayor densidad y un carácter más técnico; cuidar la lectura de selección de personal. **Referencia conceptual:** relación entre About, Experience y Projects de Brittany Chiang; no clonar su plantilla.

## 03 · Catálogo de producto

**Archivo:** `03-product-catalog.html` · **Viewport de comparación:** 1440 × 1100.

Composición clara y orientada a explorar proyectos; cabecera compacta, identidad breve y un catálogo dominante de ocho proyectos. Tipografía sans de sistema, superficie blanca/azul tenue y un acento azul fuerte. Mezclar tarjeta destacada y grilla de casos, sin estadísticas decorativas ni pantallas falsas. Filtros locales reales con botones `data-filter="todos|backend|terminal|movil|web"`, `aria-pressed`, contenedor accesible y contador `role="status"`. Cada tarjeta usa `data-category` con uno o varios términos; Terminal muestra Esquema, Pulso y Buzón. Usar `[hidden] { display: none !important; }`. Details/anchors sirven para abrir fichas, sin acciones de red ficticias.

**Ventaja:** muestra amplitud y permite ir a los proyectos pertinentes. **Costo:** la biografía y la escritura tienen menos peso inicial. **Referencia conceptual:** trabajo/craft de Rauno y categorías reconocibles de Josh, sin copiar sus componentes.

## Reglas de entrega

1. Cada HTML es autocontenido: CSS/JS/SVG inline, sin dependencias, URLs externas, imágenes externas/locales enlazadas ni fuentes remotas. Solo stacks de fuentes del sistema. No escribir un design/system.md inventado.
2. UI en español, `lang="es"`, un `h1`, landmarks, enlace de salto, navegación/CTA por anchors internos existentes. Usar texto para los repositorios y redes si se muestran; no botones sin efecto ni enlaces `href="#"`.
3. Foco visible, contraste AA como objetivo verificable, objetivos táctiles cercanos a 44 px, reflujo a 390 px y a 200% de zoom, sin overflow horizontal. Honrar reduced motion; no animación innecesaria.
4. Proyectos en desarrollo siempre rotulados como tales. No llamar «demo» a una ficha conceptual. Contacto público real sin afirmar disponibilidad.
5. Lectura móvil coherente, imágenes decorativas SVG con `aria-hidden`; gráficos informativos con nombre accesible. No depender de hover.
6. Diferencias estructurales visibles entre las tres propuestas. Mantener aproximadamente 180–300 líneas legibles por archivo como referencia de revisión, nunca minificar ni omitir contenido por un tope artificial.
7. El manifiesto y las referencias los integra el padre. Los escritores solo editan su artboard, sin commits ni código de producción.
