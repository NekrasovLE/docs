# Snap Controller

Interactive handling, ghost preview, two-handed VR physics, and assembly tracking component (`USnapControllerComponent`).

---

## Details Panel Properties

### Category: Controller & Controller|Overrides

| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`bIsAssemblyBase`** | `bool` | `false` | Marks this actor as a stationary base (never projects ghosts onto parts). Non-movable actors are treated as base automatically. |
| <span id="snapduration" class="scroll-mt-20"></span>**`SnapDuration`** *(bOverride_SnapDuration)* | `float` | `0.22` | Override smooth glide duration (seconds) upon release. |
| **`bShowGhostPreview`** *(bOverride_ShowGhostPreview)* | `bool` | `true` | Override ghost preview visibility while held. |
| **`bGrabAttachedPartPicksUpAssembly`** *(bOverride_GrabAttachedPartPicksUpAssembly)* | `bool` | `true` | Override whether grabbing an attached part lifts the entire assembly. |
| **`bEnableTensionDisassembly`** *(bOverride_EnableTensionDisassembly)* | `bool` | `true` | Override two-handed tension disassembly (HL: Alyx style). |
| **`bPreserveInitialPhysicsState`** *(bOverride_PreserveInitialPhysicsState)* | `bool` | `true` | Override restoring initial physics state on detach. |

### Category: Assembly (Enable ONLY on Root / Chassis!)

| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="benableassemblytracking" class="scroll-mt-20"></span>**`bEnableAssemblyTracking`** | `bool` | `false` | Master switch for assembly completeness validation. |
| **`ValidationMode`** | `ESnapValidationMode` | `AllSocketsOccupied` | `AllSocketsOccupied` or `RequiredSocketsOccupied`. |
| **`RequiredSocketNames`** | `TArray<FName>` | Empty | List of mandatory socket names (`GetAvailableSocketNames` dropdown). |
| **`bIsFullyAssembled`** | `bool` *(Read-only)* | `false` | Whether this actor / sub-assembly satisfies its criteria. |

---

## Blueprint Events

### Controller|Events
| Delegate | Parameters | Description |
| :--- | :--- | :--- |
| **`OnSnapCandidateChanged`** | `bool bHasCandidate, FTransform CandidateTransform, HeldSocket, TargetSocket` | Fired when a valid candidate enters or leaves range. |
| **`OnSnapProximityChanged`** | `float ProximityAlpha, bool bCanSnap, HeldSocket, TargetSocket` | Continuous proximity tick (`0.0..1.0`). |
| **`OnSnapCompleted`** | `USnapSocketComponent* HeldSocket, USnapSocketComponent* TargetSocket` | Fired when smooth snap finishes and locks. |
| **`OnSnapDetached`** | *(none)* | Fired when detached from a socket. |
| **`OnSnapTensionChanged`** | `float TensionAlpha` | Continuous two-handed tension factor (`0.0..1.0`). |

### Assembly|Events
| Delegate | Parameters | Description |
| :--- | :--- | :--- |
| **`OnSubAssemblyCompleted`** | `AActor* SubAssemblyActor, TArray<AActor*> ConnectedParts` | Fired when local sub-assembly criteria are met. |
| <span id="onfullassemblycompleted" class="scroll-mt-20"></span>**`OnFullAssemblyCompleted`** | `AActor* RootAssemblyActor, TArray<AActor*> AllConnectedParts` | Fired on Root when all parts and sub-assemblies are 100% complete. |
| **`OnAssemblyBroken`** | `AActor* RootActor, AActor* DetachedPart` | Fired when a required part is removed from a completed structure. |

---

## Grab Integration

PointSnap supports three ways to integrate with your VR grab system, checked in priority order:

1. **`ISnapGrabbableInterface` (Recommended)** — implement this Blueprint/C++ interface directly on your Actor **or** on any attached grab `ActorComponent`. No reflection or hard dependency on the VR Template is required:
   - `IsSnapGrabbed()` — returns `true` while the actor is held by a player hand.
   - `GetSnapGrabbingHand()` — returns the grabbing hand identifier (e.g., `Left`, `Right`, or `None`).
   - `GetSnapGrabAttachComponent()` — optional `USceneComponent*` (such as a `MotionControllerComponent`) to re-attach the actor to when detaching from a socket while still held.
2. **Unreal VR Template (`BP_GrabComponent`)** — detected automatically out of the box with zero extra setup.
3. **Manual Notifications** — call **`NotifyGrabbed()`** and **`NotifyDropped()`** directly from Blueprint or C++ if you prefer imperative control.

> [!TIP]
> If you add a grab component dynamically at runtime (after `BeginPlay`), call **`RefreshGrabComponents()`** on `USnapControllerComponent` so the controller re-caches your grab components and wakes tick if needed.

---

## Handling & Assembly Methods

- **`NotifyGrabbed()` / `NotifyDropped()`** — manual grab/release notifications (if not using `ISnapGrabbableInterface` or `BP_GrabComponent`).
- **`RefreshGrabComponents()`** — re-scans the owning actor for `ISnapGrabbableInterface` and VR Template grab components added at runtime.
- **`DetachFromSocket(SocketToDetach)`** — manually trigger detachment.
- **`ResolveLogicalAssemblyRoot()`** — deterministically resolves the logical Root actor of the connected hierarchy.

---

## Runtime Architecture & Performance

- **Smart Tick:** `USnapControllerComponent` disables its component tick automatically on stationary bases (`bIsAssemblyBase` or `Mobility != Movable`) and non-grabbable actors, waking only when grabbed or actively interpolating a snap.
- **Dynamic Scale Preservation:** When a snapped part is detached from a socket, PointSnap preserves its world scale cleanly without accumulating parent transform distortion.
- **Per-World Socket Registry (`UPointSnapWorldSubsystem`):** All active `USnapSocketComponent` instances are tracked inside a `UWorldSubsystem` scoped to each `UWorld`, ensuring clean isolation across PIE sessions and Seamless Travel with automatic cleanup on world unload.