---
order: 0
---

# 🧲 PointSnap — Plugin Documentation

Welcome to the official documentation for **PointSnap** for Unreal Engine 5!

![PointSnap VR Showcase — Pipes, Modular Car, Battery Charger](./img/pointsnap-showcase.gif)

> [!TIP]
> **Epic Games FAB Marketplace & Support:**  
> Get the plugin on the [author's FAB seller page](https://www.fab.com/sellers/NekrasovLE). Questions and bug reports are welcome via [GitHub Issues](https://github.com/NekrasovLE/PointSnapDemo/issues).

---

## About PointSnap

**PointSnap** is a high-performance Data-Driven socket snapping and modular assembly system for Unreal Engine 5, built specifically for VR experiences.

Key highlights:
- **Zero-Code & Data-Driven:** radii, angles, rotation modes, ghost previews, and sounds live inside reusable **`USnapSocketProfile`** DataAssets and a centralized **2D Interaction Matrix**.
- **VR Handling (HL: Alyx style):** pick up assemblies by any part, two-handed tension detachment, and multi-ghost preview across all valid slots.

---

## Documentation Navigation

### 🚀 [Quick Start](./01-quick-start.md)
Integrate physical snapping in 60 seconds using `DA_DefaultSocketProfile`.

### ✨ [Features & Capabilities](./02-features.md)
Visual showcase based on VR scenarios (piping system, battery dock, modular assemblies):
- **[Socket Profiles & Connection Types](./02-features/01-connection-and-profiles.md)** — profile architecture, roles, rotational freedom (`Free360`, `Fixed`, `Stepped`), and 2D Matrix.
- **[Ghost Preview & Editor Debugging](./02-features/02-ghost-and-visualizers.md)** — `Connector Cylinder` and `Mesh Ghost` modes, multi-ghost projection, and viewport gizmos.
- **[Audio & Haptic Feedback](./02-features/03-audio-and-haptics.md)** — snap/detach audio cues, haptics, and physical pull-out tension resistance (`DetachTensionDistance`).
- **[Assembly Validation](./02-features/04-assembly-validation.md)** — assembly completion tracking (`OnFullAssemblyCompleted`) and multi-part validation workflows.

### 📚 [Reference (API & Settings)](./03-components.md)
Technical reference for Project Settings, DataAssets, components, and C++/Blueprint API:
- **[Project Settings](./03-components/01-project-settings.md)** — `UPointSnapSettings`
- **[Socket Profile & Matrix](./03-components/02-profile-and-matrix.md)** — `USnapSocketProfile`, `USnapInteractionMatrix`
- **[Snap Socket](./03-components/03-snap-socket.md)** — `USnapSocketComponent`
- **[Snap Controller](./03-components/04-snap-controller.md)** — `USnapControllerComponent`
- **[Function Library](./03-components/05-function-library.md)** — `UPointSnapFunctionLibrary`