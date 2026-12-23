# Imágenes de los proyectos

Guarda las imágenes en una carpeta por proyecto, por ejemplo `public/images/fitosana/`. En el registro correspondiente de `src/data/portfolio.ts` edita la lista de capturas. Los logotipos se importan desde `src/assets/projects/` en `portfolio.ts`.

```ts
screenshots: [
  '/images/fitosana/catalogo.webp',
  '/images/fitosana/producto.webp',
],
```

La pestaña **Vista previa** solo aparece cuando hay capturas. Para mostrar solo el resumen, deja `screenshots: []` y usa `imageAlt: []` en `src/i18n/projects/es.ts` y `src/i18n/projects/en.ts`.

Para capturas de escritorio usa WebP de 1920 × 1080. Si hay varias vistas, escribe en `imageAlt` una lista de títulos en el mismo orden de las capturas para ambos idiomas.

Para otros formatos, indica las dimensiones originales. Por ejemplo, una captura de Anatom AR se registra así en la lista.

```ts
{ src: '/images/anatom-ar/pulmones.webp', width: 576, height: 1280 }
```

Durante la compilación, Sharp comprueba el formato y las dimensiones. Genera variantes de 768 y 1280 píxeles cuando el original supera esos anchos. El visor ampliado conserva el original. Para probar las variantes, ejecuta `npm run build` y después `npm run preview`.

Guarda las capturas de sistemas internos fuera del proyecto. Vite copia todo el contenido de `public/` a `dist/`, incluso los archivos sin enlaces.
