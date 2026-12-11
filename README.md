# Portafolio Profesional · Azai Hernández Guzmán

Portafolio web personal que funciona como carta de presentación técnica ante reclutadores y clientes. Desarrollado con **HTML5, CSS3 y JavaScript vanilla**, siguiendo principios de diseño centrado en el usuario, enfoque *mobile-first* y buenas prácticas de accesibilidad.

🔗 **Sitio publicado:** https://ahg2404.github.io/portafolio
📁 **Repositorio:** https://github.com/AHG2404/portafolio

## Capturas de pantalla

| Escritorio | Móvil |
|---|---|
| ![Vista de escritorio](docs/screenshots/desktop.png) | ![Vista móvil](docs/screenshots/mobile.png) |

## 🎮 Modo 3D interactivo (`mundo.html`)

Además de la versión clásica, el portafolio incluye un **mundo 3D** hecho con **Three.js** con temática de **ciberseguridad**: un personaje de neón camina por una red digital y, al entrar a cada nodo (terminales de Proyectos, núcleo de Habilidades, torre de Trayectoria y candado de Contacto), aparece un panel con la información.

- Controles: `W A S D` / flechas para caminar, `Shift` correr, `R` reiniciar; cruceta táctil en celular.
- Suelo de cuadrícula con *shader* propio, pulso de escaneo y post-procesado *bloom*.
- Animación procedural de caminar/correr y colisiones propias (firewalls y bloques de datos empujables).
- Siempre hay acceso a la versión clásica (accesible y sin WebGL).
- Los textos del mundo se editan en el objeto `DATA` al inicio de `js/mundo.js`.

### Usar tu propio personaje de Blender

1. Modela y anima tu personaje en Blender con tres acciones: **`Idle`**, **`Walk`** y **`Run`** (en el *Action Editor* / NLA).
2. El personaje debe mirar hacia **-Y** en Blender (que equivale a +Z en glTF) y tener los pies en el origen.
3. *File → Export → glTF 2.0*, formato **glTF Binary (.glb)**, con *Animation* activado.
4. Guárdalo como `assets/models/personaje.glb`. El mundo lo detecta solo, lo escala a la altura correcta y cambia entre las animaciones según la velocidad. Si no existe, se usa el personaje procedural.

## Secciones

1. **Hero:** nombre, título profesional, propuesta de valor y llamadas a la acción (descargar CV, contacto, GitHub).
2. **Proyectos:** **Tamachih** (tesis profesional: sistema IoT de monitoreo de suelo con ESP32, PHP y MySQL), robot de competencia de InnovaTec (etapa regional), este portafolio 3D y modelos en Blender. Cada tarjeta abre un **modal**; el de Tamachih es el caso de estudio completo con arquitectura, seguridad aplicada, retos y métricas.
3. **Stack tecnológico:** habilidades clasificadas por área (Programación, Desarrollo Web, IoT/Hardware, Bases de datos y seguridad, Herramientas, 3D e intereses, Habilidades blandas, Idiomas), sin barras de porcentaje.
4. **Trayectoria:** ITESI, tesis profesional (2025), InnovaTec (robótica), Bachillerato Militarizado Batallón Primer Ligero y 2.º lugar en ajedrez sub-18.
5. **Contacto:** formulario con validación en el cliente (JavaScript) y enlaces a correo, GitHub y LinkedIn.

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `dialog`, `footer`)
- CSS3: variables, Grid, Flexbox, media queries mobile-first
- JavaScript (ES6+): menú responsivo, modales nativos `<dialog>`, validación de formularios
- Google Fonts (Inter, JetBrains Mono)

## Estructura de carpetas

```
portafolio/
├── index.html
├── README.md
├── assets/
│   └── img/          # imágenes optimizadas (SVG / WebP)
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── docs/
    ├── CV.pdf        # currículum descargable
    └── screenshots/  # capturas para este README
```

## Accesibilidad y rendimiento

- Enlace "Saltar al contenido", navegación con teclado y `:focus-visible`.
- Atributos `alt` descriptivos en todas las imágenes y `aria-*` en menú, modales y formulario.
- Imágenes con `width`/`height` y `loading="lazy"` para evitar saltos de diseño.
- Respeta `prefers-reduced-motion`.
- Sin frameworks ni dependencias: carga muy ligera.

## Ejecutar localmente

Abre `index.html` en el navegador, o usa un servidor local:

```bash
npx serve .
```

## Despliegue en GitHub Pages

1. Sube el proyecto a un repositorio público.
2. Ve a **Settings → Pages**.
3. En *Source* elige la rama `main` y la carpeta `/ (root)`.
4. Tu sitio quedará en `https://ahg2404.github.io/portafolio`.

## Autor

**Azai Hernández Guzmán** · Ingeniería en Sistemas Computacionales, ITESI · Irapuato, Guanajuato
[GitHub](https://github.com/AHG2404) · [LinkedIn](https://www.linkedin.com/in/tu-usuario)
