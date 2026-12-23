# Cristian Mena · Portafolio

![Cristian Mena, ingeniero de sistemas en Piura, Perú. Desarrollo de software, análisis de datos y automatización de procesos.](public/og-cover.png)

[LinkedIn](https://www.linkedin.com/in/cristian-jesus-mena-gutierrez-538502352/) · [CV en PDF](public/CV-Cristian-Mena.pdf) · [Proyectos](#proyectos) · [Desarrollo local](#desarrollo-local)

Soy Cristian Mena, ingeniero de sistemas. En este portafolio presento ocho proyectos y explico qué problema resolví, cómo lo abordé y qué tecnologías utilicé. El sitio está disponible en español e inglés.

## Proyectos

| Proyecto | Mi aporte | Enlace |
| --- | --- | --- |
| FitoSana | Desarrollé la tienda y el panel de administración. Modelé el inventario y los pedidos en MySQL e integré los pagos con Izipay. | [Tienda](https://fitosana.com.pe/) |
| MULTIMAQ Technical | Creé la demostración del inclinómetro P1646 y conecté el catálogo de repuestos con las solicitudes de cotización por WhatsApp. | [Sitio comercial](https://multimaq-tech.com/) |
| VSM Perú | Organicé la oferta de fruta para exportación en un catálogo bilingüe con calendarios de cosecha y fichas descargables. | [Sitio corporativo](https://vallesanmiguel.com/) |
| Tallanes Packers | Diseñé un mapa de mercados de exportación por fruta y tratamiento. También adapté la navegación a móviles. | [Sitio corporativo](https://tallanespackers.pe/) |
| Anatom AR | Programé una aplicación educativa en Unity y C# para explorar el cuerpo humano en 3D mediante realidad aumentada. | [Código fuente](https://github.com/cristian22m/AnatomAR-project) |

Durante mis prácticas en **Tallanes Packers** también desarrollé tres aplicaciones de acceso restringido. El portafolio describe su funcionamiento sin incluir capturas, datos operativos ni enlaces de acceso.

- **Tallanes 360** permite a cada exportador consultar el recorrido de sus lotes desde la recepción hasta el despacho.
- **Tallanes Analytics** transforma los archivos exportados de Jira en indicadores de avance, rendimiento por sprint y calidad del software.
- **Tallanes Assistant** centraliza el seguimiento de acuerdos de gerencia con responsables, vencimientos e historial de cambios.

## Cómo funciona el portafolio

- **React y TypeScript.** Las fichas comparten un modelo de datos. Al seleccionar un proyecto, la URL cambia para poder compartirlo directamente.
- **Español e inglés.** Cada idioma tiene su propia ruta, `/` o `/en/`. El selector conserva el proyecto abierto y recuerda la preferencia del visitante.
- **Tailwind CSS y estilos por sección.** La navegación se adapta al tamaño de pantalla y las animaciones respetan la preferencia de movimiento reducido.
- **Vite y Sharp.** La compilación genera HTML para cada idioma y variantes de las capturas según su tamaño. React activa las interacciones en el navegador.

## Desarrollo local

Usa Node.js 24 y npm. Desde una terminal, ejecuta lo siguiente.

```bash
git clone https://github.com/cristian22m/cristian-mena.git
cd cristian-mena
npm ci
npm run dev
```

Abre la dirección que indique Vite. Si usa el puerto predeterminado, puedes probar la [portada en español](http://localhost:5173/) o la [ficha de Anatom AR en inglés](http://localhost:5173/en/#anatom-ar).

| Comando | Función |
| --- | --- |
| `npm run lint` | Revisa el código con Oxlint. |
| `npm run build` | Verifica los tipos, compila el sitio y genera los archivos estáticos en `dist/`. |
| `npm run preview` | Sirve la última compilación local para comprobar el resultado. |

## Guía del código

| Para modificar | Archivo o carpeta |
| --- | --- |
| Proyectos, enlaces, CV y contacto | [src/data/portfolio.ts](src/data/portfolio.ts) |
| Grupos de tecnologías e iconos | [src/data/technologies.ts](src/data/technologies.ts) |
| Textos y traducciones | [src/i18n/](src/i18n/) |
| Navegación, secciones y galería | [src/components/](src/components/) |
| Estilos y diseño adaptable | [src/styles/](src/styles/) |
| HTML estático y optimización de imágenes | [scripts/](scripts/) |

Para agregar un proyecto, registra su identificador en `portfolio.ts` y utiliza el mismo identificador en las fichas de [español](src/i18n/projects/es.ts) e [inglés](src/i18n/projects/en.ts). La [guía de imágenes](docs/imagenes.md) explica cómo preparar las capturas y sus descripciones.

## Despliegue en Vercel

[vercel.json](vercel.json) configura la compilación, la salida estática, la caché y la descarga del CV. El dominio se obtiene de `VERCEL_PROJECT_PRODUCTION_URL` o de `SITE_URL` si se define una dirección pública explícita. Con el dominio configurado, la compilación genera las URL canónicas, las alternativas de idioma y el mapa del sitio.

El formulario utiliza [Web3Forms](https://docs.web3forms.com/). Antes de usar una copia del proyecto, sustituye la clave pública `contact.web3FormsKey` y el correo de respaldo `contact.email` en [src/data/portfolio.ts](src/data/portfolio.ts). La clave determina quién recibe los mensajes. Puedes reemplazarla por entorno con `VITE_WEB3FORMS_ACCESS_KEY`. Si falla el envío, el visitante puede abrir el borrador en su aplicación de correo.

## Créditos

Tipografías Bricolage Grotesque y Manrope. Los iconos de tecnologías proceden de [Simple Icons](https://github.com/simple-icons/simple-icons), [Devicon](https://github.com/devicons/devicon) y [Motion](https://github.com/motiondivision/motion).
