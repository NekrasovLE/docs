# Ghost Preview & Editor Debugging

In **PointSnap**, the preview mode is configured directly inside the **`USnapSocketProfile`** (`GhostMode`), global multi-ghost limits are set in **Project Settings**, and geometry visualizers are built into **`USnapSocketComponent`**.

![Multi-Ghost Preview & Viewport Visualizers](./img/ghost-preview-showcase.png)

---

## 1. Preview Modes (`ESnapGhostMode`)

| Display Name | Description | Demo Example |
| :--- | :--- | :--- |
| **`Connector Cylinder`** (`Cylinder`) | Generates a procedural 3D cylinder (`USnapDynamicMeshComponent`) of configured radius and length at the mating interface. | **Piping system** — visual sleeve indicating flange connection. |
| **`Mesh Ghost`** (`MeshGhost`) | Projects a translucent ghost silhouette of the held part (or the entire attached sub-assembly hierarchy!). | **Battery dock** and **car wheels**. |
| **`None / Custom (Use Events)`** (`None`) | Disables built-in meshes. Use this when implementing custom Niagara particle effects or UI indicators via controller events. | Custom VFX / UI indicators. |

### Materials, Scale & Dynamic Preview in Profile:
* **`GhostMaterial`** / **`ReadyToSnapMaterial`** — materials for search range and snap-ready alignment *(fall back to built-in `M_SnapGhost` and `MI_SnapReady` if left empty)*.
* **`GhostScale`** — ghost mesh scale offset (e.g. `1.01` or `0.99`) to prevent Z-fighting artifacts when surfaces coincide.
* **`bScaleGhostByProximity`** & **`GhostProximityMinScale`** — smoothly scales the ghost preview as the part approaches the socket center within `SnapRadius`.
* **`bShowCylinderGhostOnBothSockets`** — in `Connector Cylinder` mode, renders cylinder indicators on both the target socket and the held socket.

> 💡 For full property details, see the [Socket Profiles Reference](../03-components/02-profile-and-matrix.md#ghostmode).

---

## 2. Multi-Ghost Preview

In **`UPointSnapSettings`** (*Ghost Preview* category), you can enable simultaneous silhouette projection across all compatible empty sockets within range:

* **`bShowAllAvailableGhosts = true`** — players immediately see ghost previews across all compatible free slots (such as car wheel hubs or battery charger bays).
* **`MaxVisibleGhosts = 8`** — cap on simultaneous ghosts to preserve rendering performance.
* **`GhostPreviewMaxDistance = 250.0`** — search radius for discovering valid target sockets around the held item.

![Multi-Ghost Preview and Ready to Snap states](./img/multi-ghost-states.png)

> 💡 Configure multi-ghost limits in the [Project Settings Reference](../03-components/01-project-settings.md#bshowallavailableghosts).

---

## 3. In-Editor Viewport Gizmos (Debug)

`USnapSocketComponent` includes lightweight procedural gizmos to help align sockets directly in Blueprint or level viewports:

* **`bDrawArrow`** (`ArrowSize`, `ArrowColor`) — persistent 3D arrow showing the mating axis (+X Forward).
* **`bShowGhost`** — previews the procedural cylinder directly in the editor viewport without entering PIE.
* **`bDrawSearchRadius`** / **`bDrawSnapRadius`** — visual wireframe spheres for search and capture zones.
* **`bDrawAngleToleranceCone`** — angular tolerance cone for alignment validation.

![Socket Editor Debug Gizmos](./img/socket-debug-gizmos.png)

> 💡 See all debug properties in the [Snap Socket Component Reference](../03-components/03-snap-socket.md#bdrawarrow).
