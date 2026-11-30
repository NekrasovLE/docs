# Socket Profile & Interaction Matrix

DataAssets **`USnapSocketProfile`** and **`USnapInteractionMatrix`** define socket geometry, visuals, feedback, and pairwise compatibility.

---

## USnapSocketProfile

Create via **Content Browser → Add → Miscellaneous → Data Asset → PointSnap Socket Profile**.

![Socket Profile Asset](./img/socket-profile-asset.png)

### Identification
| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="bisdirectional" class="scroll-mt-20"></span>**`bIsDirectional`** | `bool` | `true` | If `true`, socket requires `Plug` or `Receiver` role. If `false`, symmetric (`Bidirectional`). |

### Geometry & Magnetics
| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="snapradius" class="scroll-mt-20"></span>**`SnapRadius`** | `float` | `10.0` | Radius (cm) within which the part locks upon release. |
| <span id="searchradius" class="scroll-mt-20"></span>**`SearchRadius`** | `float` | `20.0` | Detection radius (cm) for candidate tracking and `ProximityAlpha`. |
| **`AngleToleranceDegrees`** | `float` | `45.0` | Maximum angular deviation between opposing +X axes (`1..90` deg). |
| <span id="rollmode" class="scroll-mt-20"></span>**`RollMode`** | `ESocketRollMode` | `Fixed` | Rotational freedom around +X: `Fixed`, `Stepped`, `Free360`. |
| **`RollSnapSteps`** | `int32` | `4` | Discrete steps for `Stepped` mode (`EditCondition="RollMode == Stepped"`). |

### Ghost
| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="ghostmode" class="scroll-mt-20"></span>**`GhostMode`** | `ESnapGhostMode` | `Cylinder` | Visualizer mode: `None / Custom (Use Events)` (`None`), `Connector Cylinder` (`Cylinder`), `Mesh Ghost` (`MeshGhost`). |
| **`ConnectorCylinderRadius`** | `float` | `2.0` | Procedural 3D cylinder radius (cm) when `GhostMode == Cylinder`. |
| **`ConnectorCylinderLength`** | `float` | `4.0` | Procedural 3D cylinder length (cm) when `GhostMode == Cylinder`. |
| **`GhostMaterial`** | `UMaterialInterface*` | `nullptr` *(fallback: `M_SnapGhost`)* | Ghost material while inside detection range. Falls back to built-in `M_SnapGhost` if left empty. |
| **`ReadyToSnapMaterial`** | `UMaterialInterface*` | `nullptr` *(fallback: `MI_SnapReady`)* | Ghost material when ready to lock. Falls back to built-in `MI_SnapReady` if left empty. |
| **`GhostScale`** | `float` | `1.0` | Uniform ghost scale (`0.1..5.0`) to prevent Z-fighting. |
| **`bScaleGhostByProximity`** | `bool` | `false` | If `true`, ghost preview smoothly scales from `GhostScale` to `GhostProximityMinScale` as the part approaches within `SnapRadius`. |
| **`GhostProximityMinScale`** | `float` | `0.5` | Target ghost scale at the center of the target socket (`ProximityAlpha = 1.0`, active when `bScaleGhostByProximity = true`). |
| **`bShowCylinderGhostOnBothSockets`** | `bool` | `false` | In `Cylinder` mode, displays cylinder ghost previews on both the target socket and the held socket. |

### Default Feedback
| Property | C++ Type | Description |
| :--- | :--- | :--- |
| <span id="defaultsnapsound" class="scroll-mt-20"></span>**`DefaultSnapSound`** | `USoundBase*` | Default snap sound cue. |
| **`DefaultDetachSound`** | `USoundBase*` | Default detach sound cue. |
| **`DefaultSnapHaptic`** | `UHapticFeedbackEffect_Base*` | Default snap haptic effect. |
| **`DefaultDetachHaptic`** | `UHapticFeedbackEffect_Base*` | Default detach haptic effect. |

---

<span id="usnapinteractionmatrix" class="scroll-mt-20"></span>

## USnapInteractionMatrix & FSnapPairInteractionRule

**`PointSnap Interaction Matrix`** stores a 2D rule table for profile pairs (`ProfileA` ↔ `ProfileB`):

![2D Interaction Matrix Editor](./img/interaction-matrix-2d.png)

| `FSnapPairInteractionRule` Field | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`ProfileA` / `ProfileB`** | `TSoftObjectPtr<USnapSocketProfile>` | — | Order-invariant pair of profiles. |
| **`bCanConnect`** | `bool` | `true` | Whether these two profiles are allowed to connect. |
| **`DetachTensionDistance`** | `float` | `18.0` | Pull distance (cm) required to detach this pair. |
| **`SnapSound` / `DetachSound`** | `USoundBase*` | `nullptr` | Pair-specific sound overrides. |
| **`SnapHaptic` / `DetachHaptic`** | `UHapticFeedbackEffect_Base*` | `nullptr` | Pair-specific VR haptic overrides. |