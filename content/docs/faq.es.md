---
title: Preguntas frecuentes y solución de problemas
description: La demo, los permisos de la cámara, una cámara virtual que no aparece y otras dudas habituales.
---

## La demo

### ¿Qué pasa después de 100 horas?

El seguimiento en el escenario, la cámara virtual y la salida VMC se bloquean. La biblioteca de modelos sigue abriéndose y conserva todos los modelos que importaste. El bloqueo se aplica al iniciar VPuppet, nunca a mitad de un directo: si las horas se acaban mientras emites, esa sesión sigue funcionando.

### ¿Pierdo mis modelos si compro la app completa?

No. La app completa usa la misma biblioteca, así que no hace falta volver a importar nada.

### ¿A la demo le faltan funciones?

No. Hasta que se agotan las 100 horas, es la app completa.

## Cámara

### La cámara no se inicia [#camera-doesnt-start]

- **Permite el acceso a la cámara.** La primera vez que inicias la cámara, el sistema operativo pide permiso. Si dijiste que no:
  - **macOS:** Ajustes del Sistema → Privacidad y seguridad → Cámara, y activa VPuppet. Después reinicia VPuppet.
  - **Windows:** Configuración → Privacidad y seguridad → Cámara, y permite que las aplicaciones de escritorio usen la cámara.
  - **Linux:** no hay permiso que conceder; VPuppet se da acceso a la cámara a sí mismo. Si no aparece ninguna cámara, consulta [Linux: NO CAMERA FOUND](#linux-no-camera).
- **Puede que otra app esté usando la cámara.** Cierra la app de videollamadas o la pestaña del navegador que la tiene ocupada y pulsa **START CAMERA** en la sección **SOURCE**.
- **Elige la cámara correcta** en SOURCE si tienes más de una.

### Linux: NO CAMERA FOUND [#linux-no-camera]

- **Actualiza VPuppet.** Las compilaciones antiguas de Steam para Linux no incluían las piezas que WebKit necesita para ver las cámaras, así que no aparecía ninguna: NO CAMERA FOUND, o NO CAMERA en la lista de SOURCE. En Steam, comprueba que VPuppet se ha actualizado (la actualización del 19 de diciembre de 2026 o posterior) y vuelve a abrirlo. La misma actualización corrige el seguimiento que en Linux se detenía en NO FACE TO CALIBRATE o TRACKER ERROR.
- **Comprueba la cámara fuera de VPuppet.** Abre la app de cámara de tu escritorio (Cheese en GNOME, Kamoso en KDE) o ejecuta `v4l2-ctl --list-devices` en una terminal (está en el paquete `v4l-utils`): tu webcam debería aparecer con un dispositivo `/dev/video`. Si tampoco aparece ahí, el problema es la cámara o su controlador, no VPuppet.
- **Cierra otras apps que usen la cámara.** En Linux una webcam suele atender a una sola app a la vez. Cierra la app de videollamadas o la pestaña del navegador y pulsa **START CAMERA** en **SOURCE**.
- **Elige tu webcam, no VPuppet.** Cuando la [cámara virtual](/docs/virtual-camera#setup) está configurada, puede aparecer una cámara llamada **VPuppet** en SOURCE mientras CAMERA OUTPUT está activado. Es la salida del propio VPuppet: elige tu webcam real.
- **¿Sigue sin funcionar?** Pulsa `F1`, luego **REPORT A BUG**, y pega el informe en #bug-reports en Discord (consulta [¿Cómo informo de un error?](#report-a-bug)). Incluye tu distribución, la sesión de escritorio y el estado de la cámara, que es lo que necesitamos para ayudarte.

### El seguimiento va lento o con retraso

- Usa un modo de seguimiento inferior: FACE (`1`) es el que menos consume, +HANDS (`3`) el que más.
- Pon **POSE MODEL** en LITE.
- En un entorno 3D, elige la calidad LOW y desactiva la profundidad de campo.
- La superposición de depuración (`D`) muestra los fotogramas por segundo del renderizado y del seguimiento, y la latencia.
- Sube **SMOOTHING** para un movimiento más estable, bájalo para una respuesta más rápida.

### La cara del avatar se ve rara en reposo

Siéntate como sueles hacerlo, con los ojos abiertos y la boca cerrada, y pulsa **CALIBRATE** (`C`).

## Cámara virtual

### VPuppet Virtual Camera no aparece [#vcam-not-listed]

- **¿Está activada la salida?** La cámara solo aparece mientras **CAMERA OUTPUT** está activado (`W`) y VPuppet está abierto. Es intencionado: así no queda una cámara congelada cuando VPuppet no está enviando.
- **Reinicia la otra app.** Muchas apps solo leen la lista de cámaras al iniciarse.
- **macOS:**
  - VPuppet debe estar en **/Applications** (Aplicaciones).
  - La línea EXTENSION debe mostrar **ACTIVE**. Si indica que está esperando aprobación, haz clic en **OPEN SETTINGS** y apruébala.
  - Si indica que hace falta reiniciar, reinicia el Mac.
- **Windows:** haz clic en **REGISTER CAMERA** y acepta el aviso de administrador. Las apps de 32 bits no ven la cámara.
- **Linux:** pulsa **SET UP CAMERA** en el panel o activa CAMERA OUTPUT (`W`): si aún no hay cámara, se abre la ventana CAMERA SETUP. Deja marcado **KEEP THE CAMERA AFTER A RESTART** para que sobreviva a un reinicio. Consulta [Configuración inicial](/docs/virtual-camera#setup). La cámara se llama **VPuppet**.

### La cámara muestra WAITING FOR FRAMES

La cámara existe, pero no llegan fotogramas. Comprueba que VPuppet esté abierto con CAMERA OUTPUT activado.

### El fondo no es transparente en mi app de vídeo

Las cámaras no tienen transparencia. Con CLEAR, VPuppet envía el color elegido (verde por defecto); recórtalo con croma en la app receptora.

## VMC

### Mi receptor no se mueve

- Las dos apps deben usar el mismo puerto (por defecto `39539`) y el HOST de VPuppet debe apuntar al receptor (`127.0.0.1` en el mismo ordenador; si no, la IP local del otro PC).
- **SEND VMC** debe estar marcado (`V`) y la recepción debe estar activada en la otra app.
- Un cortafuegos puede bloquear el tráfico UDP entre dos ordenadores.

### La cara está congelada en el receptor

Si tu modelo es perfect sync y el receptor solo lee presets de VRM, deja activado **ALSO SEND VRM PRESETS**. En VSeeFace, activa perfect sync en el modelo receptor para usar los blendshapes de ARKit.

## Modelos

### ¿Qué modelos funcionan?

Cualquier archivo `.vrm`, VRM 0.x o 1.0. VPuppet no incluye ningún avatar. Revisa la insignia de licencia de cada modelo para saber qué permite su autor.

### ¿Puedo usar avatares FBX o glTF?

Los avatares deben ser VRM. Los archivos `.fbx` y `.glb` se usan para clips de animación y escenas 3D. Para convertir otro modelo en VRM, consulta las [guías](/docs/guides/vroid).

### Antes usaba "Puppet"

VPuppet antes se llamaba Puppet. El primer inicio traslada automáticamente los ajustes y la biblioteca antiguos al nuevo nombre.

## Ayuda e informes de errores

### ¿Dónde puedo pedir ayuda?

En el [Discord de VPuppet](https://discord.gg/VYNfZ9quAK). Pulsa `F1` (o **AYUDA** en la barra superior) y elige **UNIRSE AL DISCORD**.

### ¿Cómo informo de un error? [#report-a-bug]

1. Pulsa `F1` y rellena **¿QUÉ PASÓ?**: qué hiciste, qué esperabas y qué pasó en su lugar.
2. Haz clic en **COPIAR INFORME** (o **GUARDAR INFORME…** para un archivo).
3. Haz clic en **ABRIR DISCORD** y pega el informe en `#bug-reports`. Una captura o un vídeo corto ayudan mucho.

El informe contiene la versión de VPuppet, tu sistema (SO, distribución y sesión de Linux, GPU), el estado del seguimiento y de la cámara, el resumen técnico del modelo (no su nombre) y el registro reciente de VPuppet. No incluye modelos, imágenes ni fotogramas de la cámara, y tu nombre de usuario se quita de las rutas de archivo. Abre **QUÉ CONTIENE EL INFORME** para leerlo antes de enviarlo. No se envía nada hasta que tú lo pegues o adjuntes.

### ¿Qué son los datos de diagnóstico?

Cuando VPuppet encuentra un error, puede enviar un informe a sus desarrolladores a través de [Sentry](https://sentry.io). Está desactivado hasta que digas que sí: la primera vez que VPuppet arranca, te lo pregunta, y puedes marcar **Recordar mi elección y no volver a preguntar**. En **AJUSTES → DATOS DE DIAGNÓSTICO** (⚙ en la barra superior) puedes activarlo o desactivarlo en cualquier momento, elegir un ajuste predefinido o cada parte:

- **DATOS COMPLETOS**: datos del sistema, registros y sesiones de uso.
- **RESTRINGIDO**: solo datos del sistema.
- **ANÓNIMO**: solo el error y la versión de VPuppet.

Cada informe contiene el error, en qué parte de VPuppet ocurrió y la versión de VPuppet. Lo que puedes añadir:

- **DATOS DEL SISTEMA**: sistema operativo y versión, CPU, tarjeta gráfica, idioma y zona horaria.
- **VERSIONES**: la versión de VPuppet, el tipo de versión y las versiones de WebView y del entorno.
- **REGISTROS**: los últimos mensajes de VPuppet, sin tu nombre de usuario en las rutas de archivo.
- **SESIONES DE USO**: un aviso anónimo por cada inicio que indica si VPuppet arrancó y se cerró bien.

Cada parte tiene un interruptor para cada elemento: por ejemplo, puedes enviar el sistema operativo pero no la tarjeta gráfica.

Nunca se envían: tus modelos, imágenes, cámara o micrófono, tu dirección IP o ubicación, ni nada que te identifique.
