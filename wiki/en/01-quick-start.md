---
order: 1
icon: start
---

# Quick Start

Integrate physical socket snapping into your project in 60 seconds with zero code.

> [!NOTE]
> **Demo Showcase Scenarios:**  
> The demo project showcases 3 VR scenarios:  
> 1. **Piping System:** `Stepped` rotation, symmetric sockets, and `Cylinder` ghost preview.  
> 2. **Modular Car:** chassis, 4 `Free360` wheels, and battery assembly with completion validation (`OnFullAssemblyCompleted` / `OnAssemblyBroken`).  
> 3. **Battery Charge/Discharge Stand:** multi-ghost preview on all free slots and shared battery compatibility with the modular car.  
>
> ![PointSnap Demo Showcase](./img/quick-start-demo.gif)

---

## Setup in 60 Seconds

> [!TIP]
> **Installation:** Enable **PointSnap** under *Edit → Plugins* and restart the editor *(supports Unreal Engine 5 on Win64 and Android VR)*.

### Step 1. Add Components to Blueprint
1. Open any interactive Actor Blueprint (pipe, battery, or car component).
2. Click **`Add Component`** → add **[`USnapControllerComponent`](./03-components/04-snap-controller.md)** *(handles grab detection, ghost preview, and snap physics)*.
3. Click **`Add Component`** → add **[`USnapSocketComponent`](./03-components/03-snap-socket.md)** and attach it as a child to your main **Mesh Component** (Static or Skeletal).
4. **Grab Detection:** Unreal VR Template's `BP_GrabComponent` is detected automatically out of the box. For custom VR grab frameworks, implement **[`ISnapGrabbableInterface`](./03-components/04-snap-controller.md#grab-integration)**.

![Quick Start Step 1 Components](./img/quick-start-step1-components.png)

### Step 2. Set Socket Profile and Role
Select the `USnapSocketComponent` and open **Details → Identification**:
1. In **[`SocketProfile`](./03-components/03-snap-socket.md#socketprofile)**, choose a profile asset *(if left empty, `DA_DefaultSocketProfile` from [`DefaultSocketProfile`](./03-components/01-project-settings.md#defaultsocketprofile) in Project Settings → Plugins → PointSnap is used automatically)*.
2. Set **[`SocketRole`](./03-components/03-snap-socket.md#socketrole)**:
   - **Base Object** (battery stand, car chassis): `Receiver`.
   - **Attached Part** (battery cell, wheel): `Plug`.
   - **Symmetric Connectors** (pipes): if **[`bIsDirectional`](./03-components/02-profile-and-matrix.md#bisdirectional)** is disabled inside the assigned profile, the socket acts symmetrically and `SocketRole` hides automatically.

![Quick Start Step 2 Profile](./img/quick-start-step2-profile.png)

### Step 3. Orient in Viewport
1. Move `USnapSocketComponent` to the docking point.
2. Rotate it so the cyan 3D arrow points outward along the mating axis (+X Forward).
3. To preview capture bounds directly in the editor, toggle **[`bShowGhost`](./03-components/03-snap-socket.md#bshowghost)** and **[`bDrawSnapRadius`](./03-components/03-snap-socket.md#bdrawsnapradius)** under **Details → Debug**.

![Quick Start Step 3 Viewport](./img/quick-start-step3-viewport.png)

### Step 4. Test in Game
Launch PIE. Grab a `Plug` part and bring it near a `Receiver`:
* Within [`GhostPreviewMaxDistance`](./03-components/01-project-settings.md#ghostpreviewmaxdistance) *(configured in *Project Settings → Plugins → PointSnap*)*, ghost previews appear on all valid slots.
* Release the part — it smoothly glides over [`SnapDuration`](./03-components/04-snap-controller.md#snapduration) *(set in *Project Settings* or overridden on `USnapControllerComponent`)* and locks!

> [!NOTE]
> **Automatic Chaos Physics Collision Isolation:**  
> PointSnap automatically isolates mutual collisions between connected actors upon docking, preventing physics depenetration glitches.

---

## Troubleshooting / FAQ

- **Sockets don't snap even when touching:** Check the cyan 3D arrow (`+X` Forward) on both `USnapSocketComponent` instances. Mating sockets must point **outward** so their `+X` axes face **toward each other** during docking.
- **Ghost preview never appears between two directional sockets:** Verify `SocketRole` on both sockets. When `bIsDirectional` is enabled on the profile, a **`Plug`** only connects to a **`Receiver`** (`Plug` + `Plug` and `Receiver` + `Receiver` are rejected).
- **Two different profiles refuse to connect:** Open your **2D Interaction Matrix** (`USnapInteractionMatrix` in *Project Settings → Plugins → PointSnap*) and make sure the cell at the intersection of both `USnapSocketProfile` assets is enabled.
- **Actor never projects ghosts when grabbed:** Check the root component's **Mobility**. Actors with `Mobility != Movable` (`Static` or `Stationary`) are automatically treated as stationary bases (`bIsAssemblyBase`), which accept parts but never project ghosts themselves.
- **Grabbing isn't detected on a custom VR actor or dynamically added grab component:** Implement [`ISnapGrabbableInterface`](./03-components/04-snap-controller.md#grab-integration) on your Actor or grab component (recommended), or call `NotifyGrabbed()` / `NotifyDropped()` manually. If you add a grab component at runtime after `BeginPlay`, call **`RefreshGrabComponents()`** on `USnapControllerComponent` so it re-discovers it.
- **Part snaps at an unexpected roll angle:** Check `RollMode` (`Free360`, `Fixed`, `Stepped`) on the assigned `USnapSocketProfile` and confirm the socket's `+Z` (Up) axis aligns with the desired upright orientation.

---

## Next Steps
- **[Socket Profiles & Connection Types](./02-features/01-connection-and-profiles.md)** — configure profiles, directionality, and connection rules.
- **[Ghost Preview & Editor Debugging](./02-features/02-ghost-and-visualizers.md)** — switch between `MeshGhost` silhouettes and `Connector Cylinder` sleeves.