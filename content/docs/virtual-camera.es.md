---
title: Cámara virtual
description: Usa el avatar como una webcam llamada VPuppet Virtual Camera en Zoom, Meet, Discord, FaceTime y OBS.
---

VPuppet puede aparecer como una webcam llamada **VPuppet Virtual Camera**, para que las apps de videollamadas y de streaming usen el avatar directamente. Los controles están en la sección **VIRTUAL CAM** de la tarjeta de la cámara, abajo a la izquierda del escenario. `W` activa y desactiva la salida.

## Qué envía la cámara

- La **vista de captura**: el avatar sin interfaz, con el mismo encuadre, las mismas luces y la misma escena que el escenario.
- **1280×720** (por defecto) o **1920×1080**, a **30 fps**.
- Las cámaras no transmiten transparencia. Con un fondo **CLEAR**, el avatar se envía sobre el color elegido (verde `#00ff00` por defecto), así que puedes seguir aplicando un croma. Un entorno 3D se envía tal cual se renderiza, salvo la profundidad de campo, que solo se muestra en pantalla.

## Configuración inicial [#setup]

El panel te indica qué le falta todavía a tu sistema y te ofrece el botón adecuado.

:::tabs
::tab[macOS]

Requiere macOS 12.3 o posterior y una versión firmada (la de Steam lo está).

1. Mueve **VPuppet.app** a **/Applications** (Aplicaciones) y ábrela desde ahí. macOS solo instala extensiones de cámara de apps que estén en /Applications.

2. En **VIRTUAL CAM**, haz clic en **INSTALL** en la línea **EXTENSION**.

3. Apruébala. Haz clic en **OPEN SETTINGS** en el panel para ir a la página correcta:

   - macOS 15 y posteriores: **Ajustes del Sistema → General → Ítems de inicio y extensiones → Extensiones de cámara**, y activa **VPuppet**.
   - macOS 13–14: **Ajustes del Sistema → Privacidad y seguridad**, y haz clic en **Permitir** bajo el mensaje sobre el software del sistema de VPuppet.

4. La línea EXTENSION muestra **ACTIVE**. Activa **CAMERA OUTPUT** (`W`).

La cámara solo existe mientras VPuppet está enviando. Si desactivas la salida o cierras VPuppet, **VPuppet Virtual Camera** desaparece de la lista de cámaras de todas las apps, así que no queda ninguna cámara congelada o en negro. Si una app muestra **VPUPPET / WAITING FOR FRAMES**, la cámara está ahí pero todavía no llegan fotogramas.

La línea EXTENSION también muestra **NEEDS UPDATE** (haz clic en **UPDATE**) cuando una actualización de la app cambia la extensión, y **UNINSTALL** (pulsa dos veces para confirmar; macOS puede pedir una contraseña de administrador). Quitar VPuppet.app de /Applications también elimina la extensión.

::tab[Windows]

Windows 10 u 11.

1. En **VIRTUAL CAM**, haz clic en **REGISTER CAMERA** y acepta el aviso de administrador. Solo hace falta una vez.

2. Activa **CAMERA OUTPUT** (`W`).

Solo las apps de cámara de 64 bits pueden usar la cámara.

::tab[Linux]

Linux necesita el controlador v4l2loopback, que convierte VPuppet en una cámara que ven las demás apps. VPuppet lo configura por ti:

1. Activa **CAMERA OUTPUT** (`W`). Si todavía no hay cámara, se abre la ventana **CONFIGURAR CÁMARA**. También la abre el botón **SET UP CAMERA** del panel.
2. Pulsa **CONFIGURAR CÁMARA**. Tu sistema te pide la contraseña. Después VPuppet instala el controlador si falta (en Ubuntu, el paquete firmado para tu kernel) y crea una cámara llamada **VPuppet**.
3. Deja marcada **MANTENER LA CÁMARA TRAS REINICIAR** para hacerlo una sola vez.

**QUÉ SE EJECUTA** muestra el script exacto antes de ejecutarlo. **QUITAR CÁMARA** retira la cámara; el controlador sigue instalado.

¿Prefieres una terminal? **HACERLO EN UNA TERMINAL** muestra los mismos pasos como comandos:

```sh
sudo modprobe v4l2loopback devices=1 video_nr=10 card_label=VPuppet exclusive_caps=1
echo v4l2loopback | sudo tee /etc/modules-load.d/vpuppet-v4l2loopback.conf
echo 'options v4l2loopback devices=1 video_nr=10 card_label=VPuppet exclusive_caps=1' | sudo tee /etc/modprobe.d/vpuppet-v4l2loopback.conf
```

En Fedora, el controlador viene de RPM Fusion: actívalo antes. Con el arranque seguro activado, un controlador compilado en tu equipo (DKMS) necesita registrar una clave de firma para cargarse; la ventana te lo indica si pasa.

:::

## Usarla en una app

Elige **VPuppet Virtual Camera** (Linux: **VPuppet**) como cámara:

- **Zoom:** Configuración → Video → Cámara.
- **Discord:** Ajustes → Voz y vídeo → Cámara.
- **Google Meet, FaceTime, OBS:** el selector de cámara / fuente de vídeo.

VPuppet sigue haciendo el seguimiento, renderizando y enviando mientras su ventana está minimizada, oculta o tapada.

## ¿Sin cámara nativa? La ruta con OBS [#obs-route]

Funciona en cualquier sistema sin instalar ningún controlador de cámara.

1. En VPuppet, elige un fondo. **COLOUR** verde (`#00ff00`) es el más fácil de recortar con croma.

2. Pulsa `H` para la vista de captura: solo queda el avatar.

3. En OBS, añade una fuente de captura de ventana y elige la ventana VPUPPET: **macOS Screen Capture** (método *Window Capture*) en macOS, **Window Capture** en Windows, **Window Capture (Xcomposite)** en Linux.

4. Con fondo verde: clic derecho en la fuente → **Filters** → **+** → **Chroma Key** (color clave verde).

5. Haz clic en **Start Virtual Camera** en OBS y elige **OBS Virtual Camera** en tu app de vídeo.

:::note[Captura transparente]
CLEAR hace transparente la ventana, pero que OBS conserve esa transparencia depende de tu sistema y del método de captura (Linux necesita además un compositor). El croma es la opción fiable.
:::

## Solución de problemas

Consulta [VPuppet Virtual Camera no aparece](/docs/faq#vcam-not-listed) en las preguntas frecuentes.
