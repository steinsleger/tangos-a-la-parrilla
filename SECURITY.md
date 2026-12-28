# Seguridad / Security

## Español

Si encuentra una vulnerabilidad, no abra un issue público. Escriba a [asteins@gmail.com](mailto:asteins@gmail.com) con los detalles y los pasos para reproducirla.

El sitio es estático: no tiene servidor propio ni cuentas de usuario. En el navegador de cada persona guarda el tono elegido para cada tema y las cookies de Google Analytics (`_ga` y `_ga_*`), que distinguen a un visitante de otro.

Para medir las visitas usa Vercel Analytics, que no guarda cookies, y Google Analytics, que se carga con Google Tag Manager. Ambos servicios reciben datos de cada visita, como la página vista y el tipo de dispositivo.

Para reducir el riesgo de dependencias comprometidas, pnpm rechaza versiones con menos de 3 días de publicadas y bloquea los scripts de instalación. Las GitHub Actions están fijadas por SHA de commit.

## English

If you find a vulnerability, please don't open a public issue. Write to [asteins@gmail.com](mailto:asteins@gmail.com) with the details and steps to reproduce it.

The site is static: it has no server of its own and no user accounts. In each person's browser it stores the key chosen for each song and the Google Analytics cookies (`_ga` and `_ga_*`), which tell one visitor from another.

To measure visits it uses Vercel Analytics, which stores no cookies, and Google Analytics, loaded through Google Tag Manager. Both services receive data about each visit, such as the page viewed and the type of device.

To reduce the risk of compromised dependencies, pnpm rejects versions published less than 3 days ago and blocks install scripts. GitHub Actions are pinned by commit SHA.
