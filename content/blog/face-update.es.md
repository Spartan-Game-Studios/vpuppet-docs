---
title: Una ventana CARA más sencilla
description: Ánimos, un solo control de intensidad, los dos lados de la cara a la par y REVISAR MI CARA para adaptar cada forma a ti.
date: '2026-12-20'
---

<div class="vp-date"><a href="/es/blog/">← Blog</a>20 de diciembre de 2026</div>

La cara de tu avatar es tan buena como su ajuste. Hasta ahora, ajustarla en VPuppet significaba la tabla de la ventana CARA: 52 blendshapes de ARKit, cada uno con su ganancia y su curva, y el lado izquierdo y el derecho por separado. Potente, pero demasiado cuando solo quieres una sonrisa más grande.

Esta actualización rehace la ventana CARA (`F`) en torno a una vista sencilla y una revisión guiada. La tabla completa sigue ahí para cuando la quieras.

![La vista SIMPLE de la ventana CARA: mapa de la cara, ánimos, intensidad y rasgos](/blog/face-update/es/simple.webp)

## Empieza por un ánimo

**ÁNIMO** define el carácter de toda la cara con un clic:

- **TRANQUILO**: todo más suave, para un aire relajado.
- **NATURAL**: tu cara tal como la ve la cámara. Es la opción por defecto.
- **ALEGRE**: sonrisas más grandes y cejas arriba, ceño más suave.
- **SOMBRÍO**: ceño más marcado, sonrisas más suaves.
- **ANIME**: ojos, cejas y boca grandes, para modelos estilizados.

Debajo, **INTENSIDAD** sube o baja toda la cara, de SUTIL a GRANDE. No toca el parpadeo, así que incluso con una cara sutil los ojos se cierran del todo.

## Después, ajusta los rasgos

**RASGOS** muestra seis cosas que hace tu cara: parpadeo, sonrisa, cejas arriba, ceño, boca abierta y morritos. **MÁS RASGOS** añade siete más: ojos abiertos, entrecerrar, boca triste, dientes, labios hacia dentro, mejillas y arrugar la nariz.

Cada rasgo tiene un medidor en directo, para que veas cómo reacciona al moverte, y un control − / + de hasta tres pasos hacia cada lado. Un rasgo mueve los dos lados de la cara a la vez: un solo control de sonrisa, no uno izquierdo y otro derecho que acaban desparejados.

Señala un rasgo y el mapa de la cara de arriba ilumina la parte de la cara que lee. El mapa puede mostrar una **MALLA** o **PUNTOS**.

**RESTABLECER** vuelve a NATURAL, intensidad media y sin ajustes.

## REVISAR MI CARA

Cada cara se mueve a su manera, y las webcams ven unas expresiones mejor que otras. **REVISAR MI CARA** mide la tuya:

1. Siéntate como siempre, con tu luz de siempre.
2. Pulsa **REVISAR MI CARA**. La ventana muestra una instrucción cada vez, encima del mapa de la cara.
3. Mantén una cara neutra y luego cada expresión que te pida: parpadeo, ojos abiertos, cejas arriba, ceño, una gran sonrisa, etc. En cada paso tienes un momento para prepararte y unos segundos para mantenerla.

![Un paso de REVISAR MI CARA](/blog/face-update/es/check.webp)

Al terminar, VPuppet adapta cada forma a cuánto se mueve de verdad tu cara, así que tu sonrisa más grande se convierte en una sonrisa completa en tu avatar. También guarda tu cara neutra, igual que [CALIBRAR](../docs/getting-started.md#calibrate).

- El resultado se aplica al momento, con un botón **DESHACER** por si te gustaba más como estaba.
- No todas las caras hacen de todo. Si la cámara apenas vio una expresión, ese rasgo muestra un aviso con **REVISAR**, que vuelve a revisar solo esa expresión.
- **SALTAR** pasa una expresión que no puedas hacer. **PARAR**, o cerrar la ventana, cancela sin cambiar nada.

![El resultado, con DESHACER y un rasgo que la cámara apenas vio](/blog/face-update/es/result.webp)

El ánimo y la intensidad se siguen aplicando encima de la revisión, así que puedes revisar una vez y luego cambiar entre ALEGRE y SOMBRÍO cuanto quieras.

## AVANZADO

¿Prefieres los mandos? **AVANZADO** tiene la tabla completa de formas, con la ganancia, la curva y la salida en directo de cada una. **CAMBIAR IZQUIERDA Y DERECHA A LA VEZ** viene activado, así que al editar `eyeBlinkLeft` también cambia `eyeBlinkRight`. Desmárcalo para ajustar cada lado por separado. Aquí también puedes guardar tus propios presets.

![AVANZADO: todas las formas, con izquierda y derecha enlazadas](/blog/face-update/es/advanced.webp)

Al editar la tabla, tus ganancias pasan a ser personalizadas: la vista SIMPLE lo indica y no muestra ningún ánimo elegido. Elige un ánimo para volver a los ajustes sencillos. Tus ganancias a mano se guardan antes como un preset llamado **MIS GANANCIAS**.

## Si ya habías ajustado tu cara

Nada cambia por sí solo. Si ajustaste ganancias a mano antes de esta actualización, VPuppet las conserva y las abre como personalizadas. Elige un ánimo cuando quieras; tus ganancias anteriores siguen guardadas en MIS GANANCIAS.

## Consíguelo

La actualización ya está en Steam para macOS, Windows y Linux, en la app completa y en la demo gratuita. ¿Dudas o problemas? **AYUDA** (`F1`) tiene enlaces a nuestro Discord y a los informes de errores.
