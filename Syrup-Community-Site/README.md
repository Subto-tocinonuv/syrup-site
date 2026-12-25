# Syrup Community Site

Web estática para ver y descargar mods de Syrup. Incluye los dos paquetes `.syrup` actuales. El installer queda pendiente hasta cerrar la beta `0.0.1.0`.

## Ver la web

Para verla en tu PC, abre la carpeta con VS Code y pulsa **Go Live** usando la extensión Live Server. La web usa `mods.json`, así que no la abras con doble clic.

## Publicarla gratis

1. Crea una cuenta de GitHub y un repositorio público, por ejemplo `syrup-community`.
2. Sube todo lo que hay dentro de esta carpeta al repositorio.
3. En GitHub abre **Settings → Pages** y elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. GitHub te dará una dirección pública gratuita para la web.

## Cómo propone mods la comunidad

Cada autor hace un *fork* del repositorio, añade su paquete `.syrup` dentro de `downloads/`, agrega una entrada a `mods.json` y abre un *pull request*. Revisa el mod y acepta el cambio para publicarlo. No se publica automáticamente ningún archivo enviado por alguien.

Para agregar el installer más adelante, copia su archivo a `downloads/` y añade su botón a `index.html` cuando la beta esté terminada.

