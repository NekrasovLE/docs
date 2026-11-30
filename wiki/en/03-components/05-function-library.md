# Function Library

Static utility library **`UPointSnapFunctionLibrary`** for math calculations and querying connected assemblies from C++ and Blueprints.

---

## Function Reference

### Math
| Function | Return Type | Description |
| :--- | :--- | :--- |
| **`CalculateDockingTransform(HeldSocket, TargetSocket)`** | `FTransform` | Computes world actor transform for flush docking. |
| **`AreSocketsCompatibleAndFacing(SocketA, SocketB)`** | `bool` | Checks matrix/role compatibility and opposing +X alignment. |

### Assembly
| Function | Return Type | Description |
| :--- | :--- | :--- |
| **`GetAllConnectedAssemblyParts(AnyPartInAssembly)`** | `TArray<AActor*>` | Returns all actors connected in the assembly. |
| **`GetAssemblyController(AnyPartInAssembly)`** | `USnapControllerComponent*` | Finds `USnapControllerComponent` in the assembly. |