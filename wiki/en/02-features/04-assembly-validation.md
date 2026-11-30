# Assembly Validation

In **PointSnap**, assembly completeness tracking is built directly into **`USnapControllerComponent`**, eliminating the need for custom inventory managers or manual part counters.

---

## 1. Assembly Tracking

Enable **`bEnableAssemblyTracking = true`** on the `USnapControllerComponent` of your base root Actor (e.g. car chassis or battery charging stand):

* **`ValidationMode = AllSocketsOccupied`** — assembly is marked complete once every single socket on the actor is filled (ideal for a 4-slot battery charger).
* **`ValidationMode = RequiredSocketsOccupied`** — checks only sockets listed in the `RequiredSocketNames` array (great when an actor has optional attachment points).

---

## 2. Assembly Lifecycle Events

The controller automatically fires clean Blueprint events:

* **`OnFullAssemblyCompleted`** — **the entire assembly is 100% complete!** The definitive trigger for gameplay logic (powering on, triggering quests, enabling drivability).
* **`OnSubAssemblyCompleted`** — a local sub-assembly or branch has satisfied its requirements.
* **`OnAssemblyBroken`** — a required part was detached from a previously completed assembly (e.g. unplugging a battery or removing a wheel).

> 💡 Check out all assembly properties in the [Snap Controller Component Reference](../03-components/04-snap-controller.md#onfullassemblycompleted).

---

## 3. Demo Showcase: Modular Car

> [!NOTE]
> **Modular Vehicle Assembly Workflow:**  
> 1. A base chassis Actor equipped with 4 wheel sockets (`DA_SnapWheel`, `Free360` roll mode) and a shared battery bay (`DA_SnapBattery`, `Fixed` roll mode).  
> 2. The player mounts 4 wheels onto the hubs and drops a battery from the charger dock into the rear bay.  
> 3. Locking the final part fires **`OnFullAssemblyCompleted`** → the chassis turns red, emissive headlights ignite, and the confirmation chime plays! Removing any part fires **`OnAssemblyBroken`** and resets the state immediately.  
>
> ![Modular Car Assembly Demo](./img/car-assembly-completed.gif)
