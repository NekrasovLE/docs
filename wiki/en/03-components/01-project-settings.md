# Project Settings

Global plugin configuration (`UPointSnapSettings`). Located at **Edit → Project Settings → Plugins → PointSnap**.

---

## Category: Defaults

| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| <span id="defaultsocketprofile" class="scroll-mt-20"></span>**`DefaultSocketProfile`** | `TSoftObjectPtr<USnapSocketProfile>` | `DA_DefaultSocketProfile` | Fallback profile used by sockets without an explicit `SocketProfile`. |
| <span id="defaultsnapduration" class="scroll-mt-20"></span>**`DefaultSnapDuration`** | `float` | `0.22` | Default smooth glide duration (seconds) upon release. |
| <span id="defaultdetachtensiondistance" class="scroll-mt-20"></span>**`DefaultDetachTensionDistance`** | `float` | `18.0` | Default pull distance (cm) required before tension detachment triggers. |
| **`bDefaultGrabAttachedPartPicksUpAssembly`** | `bool` | `true` | Whether grabbing an attached part lifts the entire assembly. |
| **`bDefaultEnableTensionDisassembly`** | `bool` | `true` | Whether two-handed tension detachment is enabled by default. |
| **`bDefaultPreserveInitialPhysicsState`** | `bool` | `true` | Whether to restore each part's original physics/collision state on detach. |

---

## Category: Ghost Preview

| Property | C++ Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`bDefaultShowGhostPreview`** | `bool` | `true` | Default ghost preview visibility. |
| <span id="bshowallavailableghosts" class="scroll-mt-20"></span>**`bShowAllAvailableGhosts`** | `bool` | `true` | Display ghosts on all valid target sockets simultaneously rather than only the best candidate. |
| **`MaxVisibleGhosts`** | `int32` | `8` | Maximum simultaneous ghost previews per controller (`1..32`). |
| <span id="ghostpreviewmaxdistance" class="scroll-mt-20"></span>**`GhostPreviewMaxDistance`** | `float` | `250.0` | Maximum search radius (cm) for displaying ghost previews. |

---

## Category: Interaction Matrix

| Property | C++ Type | Description |
| :--- | :--- | :--- |
| **`DefaultInteractionMatrix`** | `TSoftObjectPtr<USnapInteractionMatrix>` | Optional external matrix DataAsset (takes precedence over `InlineRules` if set). |
| **`RegisteredProfiles`** | `TArray<TSoftObjectPtr<USnapSocketProfile>>` | Profiles forming rows and columns of the inline 2D matrix. |
| **`InlineRules`** | `TArray<FSnapPairInteractionRule>` | Pairwise compatibility rules configured directly in Project Settings. |