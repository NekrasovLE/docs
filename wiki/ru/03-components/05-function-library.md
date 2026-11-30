# Function Library

Статическая библиотека функций **`UPointSnapFunctionLibrary`** для расчётов и работы со сборками из C++ и Blueprints.

---

## Список функций

### Math (Математика и совместимость)
| Функция | Возвращает | Описание |
| :--- | :--- | :--- |
| **`CalculateDockingTransform(HeldSocket, TargetSocket)`** | `FTransform` | Вычисляет мировой трансформ актора для стыковки заподлицо. |
| **`AreSocketsCompatibleAndFacing(SocketA, SocketB)`** | `bool` | Проверяет совместимость по матрице/ролям и угол между осями +X. |

### Assembly (Запросы по сборке)
| Функция | Возвращает | Описание |
| :--- | :--- | :--- |
| **`GetAllConnectedAssemblyParts(AnyPartInAssembly)`** | `TArray<AActor*>` | Возвращает все акторы, соединённые в данную сборку. |
| **`GetAssemblyController(AnyPartInAssembly)`** | `USnapControllerComponent*` | Находит `USnapControllerComponent` в сборке данного актора. |