---
title: Virtual camera
description: Use the avatar as a webcam called VPuppet Virtual Camera in Zoom, Meet, Discord, FaceTime and OBS.
---

VPuppet can show up as a webcam called **VPuppet Virtual Camera**, so video-call and streaming apps can use the avatar directly. The controls are in the camera card's **VIRTUAL CAM** section, bottom left of the stage. `W` switches the output on and off.

## What the camera sends

- The **capture view**: the avatar without any interface, with the same framing, lights and scene as the stage.
- **1280×720** (default) or **1920×1080**, at **30 fps**.
- Cameras carry no transparency. With a **CLEAR** background the avatar is sent over the chosen colour (green `#00ff00` by default), so you can still chroma-key it. A 3D environment is sent as rendered, except depth of field, which is shown on screen only.

## One-time setup [#setup]

The panel tells you what your system still needs and offers the right button.

:::tabs
::tab[macOS]

Needs macOS 12.3 or later and a signed build (the Steam build is signed).

1. Move **VPuppet.app** to **/Applications** and open it from there. macOS installs camera extensions only from apps in /Applications.

2. In **VIRTUAL CAM**, click **INSTALL** on the **EXTENSION** line.

3. Approve it. Click **OPEN SETTINGS** in the panel to jump to the right page:

   - macOS 15 and later: **System Settings → General → Login Items & Extensions → Camera Extensions**, and switch **VPuppet** on.
   - macOS 13–14: **System Settings → Privacy & Security**, and click **Allow** under the message about VPuppet's system software.

4. The EXTENSION line reads **ACTIVE**. Switch **CAMERA OUTPUT** on (`W`).

The camera exists only while VPuppet is sending. Turn the output off or quit VPuppet and **VPuppet Virtual Camera** disappears from every app's camera list, so no frozen or black camera is left behind. If an app shows **VPUPPET / WAITING FOR FRAMES**, the camera is there but no frames are arriving yet.

The EXTENSION line also shows **NEEDS UPDATE** (click **UPDATE**) after an app update changes the extension, and **UNINSTALL** (press twice to confirm; macOS may ask for an administrator password). Removing VPuppet.app from /Applications also removes the extension.

::tab[Windows]

Windows 10 or 11.

1. In **VIRTUAL CAM**, click **REGISTER CAMERA** and accept the administrator prompt. This is needed once.

2. Switch **CAMERA OUTPUT** on (`W`).

Only 64-bit camera apps can use the camera.

::tab[Linux]

Linux needs the v4l2loopback driver, which turns VPuppet into a camera other apps can see. VPuppet sets it up for you:

1. Switch **CAMERA OUTPUT** on (`W`). If there is no camera yet, the **CAMERA SETUP** window opens. You can also open it with **SET UP CAMERA** in the panel.
2. Press **SET UP CAMERA**. Your system asks for your password. VPuppet then installs the driver if it is missing (on Ubuntu, the signed package for your kernel) and creates a camera called **VPuppet**.
3. Leave **KEEP THE CAMERA AFTER A RESTART** ticked so you only do this once.

**WHAT RUNS** shows the exact script before you run it. **REMOVE CAMERA** takes the camera away again; the driver stays installed.

Rather use a terminal? **DO IT IN A TERMINAL INSTEAD** lists the same steps as commands:

```sh
sudo modprobe v4l2loopback devices=1 video_nr=10 card_label=VPuppet exclusive_caps=1
echo v4l2loopback | sudo tee /etc/modules-load.d/vpuppet-v4l2loopback.conf
echo 'options v4l2loopback devices=1 video_nr=10 card_label=VPuppet exclusive_caps=1' | sudo tee /etc/modprobe.d/vpuppet-v4l2loopback.conf
```

On Fedora, the driver comes from RPM Fusion: enable it first. With Secure Boot on, a driver built on your machine (DKMS) needs a signing key enrolled before it loads; the window says so if that happens.

:::

## Use it in an app

Choose **VPuppet Virtual Camera** (Linux: **VPuppet**) as the camera:

- **Zoom:** Settings → Video → Camera.
- **Discord:** Settings → Voice & Video → Camera.
- **Google Meet, FaceTime, OBS:** the camera / video source picker.

VPuppet keeps tracking, rendering and sending while its window is minimised, hidden or covered.

## No native camera? The OBS route [#obs-route]

This works on every OS without installing a camera driver.

1. In VPuppet, pick a background. **COLOUR** green (`#00ff00`) is the easiest to key.

2. Press `H` for capture view: only the avatar remains.

3. In OBS, add a window capture source and pick the VPUPPET window: **macOS Screen Capture** (method *Window Capture*) on macOS, **Window Capture** on Windows, **Window Capture (Xcomposite)** on Linux.

4. For a green background: right-click the source → **Filters** → **+** → **Chroma Key** (key colour green).

5. Click **Start Virtual Camera** in OBS and choose **OBS Virtual Camera** in your video app.

:::note[Transparent capture]
CLEAR makes the window transparent, but whether OBS keeps that transparency depends on your OS and capture method (Linux also needs a compositor). A chroma key is the dependable route.
:::

## Troubleshooting

See [VPuppet Virtual Camera isn't listed](./faq.md#vcam-not-listed) in the FAQ.
