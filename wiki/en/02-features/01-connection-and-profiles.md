# Socket Profiles & Connection Types

In **PointSnap**, geometry settings, roles, roll freedom, and sound effects are stored inside reusable **`USnapSocketProfile`** DataAssets (Single Source of Truth), while cross-profile compatibility is centrally managed via the **2D Interaction Matrix**.

---

## 1. Key Profile Parameters (`USnapSocketProfile`)

Instead of configuring capture radiuses and audio cues on each socket individually, you create a single profile DataAsset and assign it to any socket. The profile defines the core docking rules:

* **`SearchRadius`** — active candidate detection radius and `ProximityAlpha` range *(overall ghost visibility distance around the hand is controlled globally by `GhostPreviewMaxDistance` in Project Settings)*.
* **`SnapRadius`** — capture radius: as soon as sockets reach this distance and satisfy angular alignment, the part smoothly glides and locks.
* **`AngleToleranceDegrees`** — maximum angular alignment cone (defaults to `45°`). If approach angle is too steep, snapping is inhibited.
* **`RollMode`** — rotational freedom around the mating axis (`Free360`, `Fixed`, or `Stepped`).
* **`GhostMode`** — visual preview style (procedural sleeve cylinder or `Mesh Ghost` silhouette).
* **`DefaultSnapSound` / `DefaultSnapHaptic`** — docking click sound and haptic pulse for VR/gamepads.

![Socket Profile Asset](./img/socket-profile-asset.png)

> 💡 For full property signatures, types, and defaults, see the [Socket Profiles Reference](../03-components/02-profile-and-matrix.md#usnapsocketprofile).

---

## 2. Connection Models (Directionality & Roles)

The **`bIsDirectional`** flag in `USnapSocketProfile` toggles the socket between a symmetric port and a plug/receiver setup:

| Connector Type | Socket Role (`SocketRole`) | In-Game Behavior |
| :--- | :--- | :--- |
| **Symmetric** (`bIsDirectional = false`) | *(Hidden in socket)* | Universal port. Any two sockets sharing this profile connect bidirectionally (**pipes**, adapters, hoses). |
| **Receiver** (`bIsDirectional = true`) | **`Receiver`** | Stationary base dock. Accepts parts, never projects ghost previews (slots in **battery dock**, wheel hubs on **car chassis**). |
| **Plug** (`bIsDirectional = true`) | **`Plug`** | Attach-ready part. Projects a ghost preview when held near a `Receiver` (**battery cell**, **wheel**, engine module). |

---

## 3. Rotational Freedom (`RollMode`)

In Unreal Engine, the socket mating axis is always local **+X Forward** (the direction of the cyan arrow). Rotation (`RollMode`) occurs around this axis, while the local **+Z Up** axis defines the part's upright orientation:

1. **`Free360` (Unrestricted 360° Rotation) — car wheels & cylindrical parts:**  
   Part docks at any continuous roll angle around the mating axis. Ideal for wheels, round connectors, and swivel fittings.
2. **`Fixed` (Strict Orientation) — batteries:**  
   Enforces exact "top-to-top" (+Z to +Z) alignment with zero roll freedom. Used for keyed batteries with polarity slots or asymmetric modules.
3. **`Stepped` (Discrete Incremental Snapping) — pipes & angled elbows:**  
   Snaps to discrete angular steps calculated as `360° / RollSnapSteps` (default `4` → 90° intervals). Ideal for assembling modular piping with 90° elbows and T-junctions.

---

## 4. Compatibility & 2D Interaction Matrix

In practical games, you need to ensure parts only snap into designated slots:
* **Default behavior:** Identical profiles can snap together; different profiles **cannot**.
* **Enabling cross-profile docking:** If you have an adapter or universal connector, open the **2D Matrix** in *Project Settings → Plugins → PointSnap* and enable **`bCanConnect = true`** on the cell where those profiles intersect (e.g. `DA_Adapter` ↔ `DA_SnapTubes`).
* **Pair-specific rules (`FSnapPairInteractionRule`):** For any profile pair, you can override detach tension distance (`DetachTensionDistance`), unique snap/detach sounds, or haptic pulses.

![2D Interaction Matrix Editor](./img/interaction-matrix-2d.png)

> 💡 Read more in the [2D Interaction Matrix Reference](../03-components/02-profile-and-matrix.md#usnapinteractionmatrix).

---

## 5. Automatic Physics Collision Isolation (Chaos Physics)

Upon snapping, PointSnap automatically isolates mutual collisions between the connected actors. This eliminates Chaos physics jitter, instability, and mesh pop artifacts when mating surfaces overlap.
