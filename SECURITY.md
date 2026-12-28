# Seguridad / Security

## Español

Si encuentra una vulnerabilidad, no abra un issue público. Escriba a [asteins@gmail.com](mailto:asteins@gmail.com) con los detalles y los pasos para reproducirla.

El sitio es estático: no tiene servidor propio ni cuentas de usuario. En el navegador de cada persona guarda el tono elegido para cada tema, la elección sobre las cookies y, si corresponde, las de Google Analytics (`_ga` y `_ga_*`), que distinguen a un visitante de otro. En el Espacio Económico Europeo, el Reino Unido y Suiza, Google Analytics solo se carga con permiso del visitante.

Para medir las visitas usa Vercel Analytics, que no guarda cookies, y Google Analytics, que se carga con Google Tag Manager. Ambos servicios reciben datos de cada visita, como la página vista y el tipo de dispositivo. Los detalles están en la [página de privacidad](https://tangosalaparrilla.com.ar/privacidad/).

Para reducir el riesgo de dependencias comprometidas, pnpm rechaza versiones con menos de 3 días de publicadas y bloquea los scripts de instalación. Las GitHub Actions están fijadas por SHA de commit.

## English

If you find a vulnerability, please don't open a public issue. Write to [asteins@gmail.com](mailto:asteins@gmail.com) with the details and steps to reproduce it.

The site is static: it has no server of its own and no user accounts. In each person's browser it stores the key chosen for each song, the choice about cookies and, where applicable, those of Google Analytics (`_ga` and `_ga_*`), which tell one visitor from another. In the European Economic Area, the United Kingdom and Switzerland, Google Analytics only loads with the visitor's permission.

To measure visits it uses Vercel Analytics, which stores no cookies, and Google Analytics, loaded through Google Tag Manager. Both services receive data about each visit, such as the page viewed and the type of device. The [privacy page](https://tangosalaparrilla.com.ar/privacidad/), in Spanish, has the details.

To reduce the risk of compromised dependencies, pnpm rejects versions published less than 3 days ago and blocks install scripts. GitHub Actions are pinned by commit SHA.
