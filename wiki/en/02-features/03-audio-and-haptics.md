# Audio & Haptic Feedback

In **PointSnap**, sound cues and tactile haptic feedback for gamepads and VR controllers follow a two-tier inheritance structure: **Profile Defaults** → **Pairwise Overrides in the 2D Interaction Matrix**.

---

## 1. Sound Cues & Tactile Pulses

Each connector type can be tailored with satisfying physical feedback:

| Event | Profile Properties | In-Game Description & Example |
| :--- | :--- | :--- |
| **Snap** | `DefaultSnapSound`<br>`DefaultSnapHaptic` | Audio cue and tactile impulse played when a part locks into position (sharp click on **battery** terminals, metallic clank on **pipes**, solid latch on **car wheel**). |
| **Detach** | `DefaultDetachSound`<br>`DefaultDetachHaptic` | Audio and vibration triggered upon overcoming pull-out tension (unplugging battery, releasing pipe coupling, dismounting a wheel). |

### Two-Tier Inheritance:
1. **Profile Level (`USnapSocketProfile`):** Default sound and haptic assets applied whenever sockets of this profile connect or disconnect.
2. **Pair Level in 2D Matrix (`FSnapPairInteractionRule`):** When mating two specific profiles (e.g. `DA_Adapter` ↔ `DA_SnapTubes`), you can override unique audio/haptic effects directly inside that matrix cell in *Project Settings*.

> 💡 For property signatures, see the [Socket Profiles Reference](../03-components/02-profile-and-matrix.md#defaultsnapsound).

---

## 2. Detach Tension Resistance

To prevent assemblies from accidentally breaking apart due to minor controller jitter or casual nudges, PointSnap provides physical pull-out tension resistance:

* **`DetachTensionDistance`** (defaults to `18.0 cm` in *Project Settings → Plugins → PointSnap*, or overridden per profile/matrix pair).
* When a player grabs an attached component and pulls it, the socket holds firm until hand displacement exceeds this distance threshold.
* Crossing the threshold immediately detaches the actor, playing `DetachSound` and `DetachHaptic`.

> 💡 Find tension configuration in the [Project Settings Reference](../03-components/01-project-settings.md#defaultdetachtensiondistance).
