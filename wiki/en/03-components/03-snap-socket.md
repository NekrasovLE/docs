# Snap Socket

Physical docking port component (`USnapSocketComponent`), inheriting from `USceneComponent`. Position and Forward (+X) axis define docking location and direction.

---

## Details Panel Properties

### Category: Identification

| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="socketprofile" class="scroll-mt-20"></span>**`SocketProfile`** | `USnapSocketProfile*` | `nullptr` | Assigned profile asset. Falls back to `DefaultSocketProfile` if null. |
| <span id="socketrole" class="scroll-mt-20"></span>**`SocketRole`** | `ESocketRole` | `Receiver` | `Receiver` (slot) or `Plug` (pin). Automatically hidden if profile `bIsDirectional == false`. |

### Category: Debug

| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="bshowghost" class="scroll-mt-20"></span>**`bShowGhost`** | `bool` | `true` | Editor 3D cylinder preview toggle (active only when `GhostMode == Cylinder`). |
| <span id="bdrawarrow" class="scroll-mt-20"></span>**`bDrawArrow`** | `bool` | `true` | Draws the procedural +X direction arrow in the editor viewport. |
| **`ArrowSize`** | `float` | `1.0` | Editor arrow scale (`0.1..10.0`). |
| **`ArrowColor`** | `FColor` | `(0, 220, 255)` | Editor arrow color. |
| <span id="bdrawsearchradius" class="scroll-mt-20"></span>**`bDrawSearchRadius`** | `bool` | `false` | Draws debug `SearchRadius` sphere. |
| <span id="bdrawsnapradius" class="scroll-mt-20"></span>**`bDrawSnapRadius`** | `bool` | `false` | Draws debug `SnapRadius` sphere. |
| **`bDrawAngleToleranceCone`** | `bool` | `false` | Draws debug `AngleToleranceDegrees` cone. |

![Socket Editor Debug Gizmos](./img/socket-debug-gizmos.png)

### State & Events (`Socket|State`, `Socket|Events`)

| Member | Type / Signature | Description |
| :--- | :--- | :--- |
| **`bIsOccupied`** | `bool` *(BlueprintReadOnly)* | Whether a part is currently attached to this socket. |
| **`ConnectedComponent`** | `TWeakObjectPtr<USnapSocketComponent>` | Currently connected partner socket. |
| **`OnSnapSocketConnected`** | `(USnapSocketComponent* ConnectedSocket)` | Fired when connection locks. |
| **`OnSnapSocketDisconnected`** | `()` | Fired when connection is broken. |

---

## Key API Methods

- **`GetEffectiveProfile()`** — returns `SocketProfile` or falls back to `DefaultSocketProfile`.
- **`GetSnapRadius()` / `GetSearchRadius()` / `GetAngleToleranceDegrees()` / `GetRollMode()` / `GetRollSnapSteps()`** — profile getters.
- **`SnapTo(USnapSocketComponent* TargetSocket)`** — programmatically lock to target socket.
- **`Unsnap()`** — disconnect current link.
- **`IsCompatibleWith(OtherSocket)`** — checks matrix compatibility and roles.
- **`IsFacing(OtherSocket)`** — checks opposing +X alignment.
- **`CalculateDockingActorTransform(TargetSocket)`** — computes world transform for flush docking.