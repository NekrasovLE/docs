# Snap Controller

Компонент **`USnapControllerComponent`**. Управляет захватом, поиском кандидатов, призраками, двуручной физикой и отслеживанием готовности сборки.

---

## Свойства панели Details

### Категория: Controller & Controller|Overrides

| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| **`bIsAssemblyBase`** | `bool` | `false` | Помечает актора как неподвижную базу (никогда не проецирует призраков на другие детали). Статические/неподвижные акторы считаются базой автоматически. |
| <span id="snapduration" class="scroll-mt-20"></span>**`SnapDuration`** *(bOverride_SnapDuration)* | `float` | `0.22` | Переопределение времени плавного притягивания при отпускании (сек). |
| **`bShowGhostPreview`** *(bOverride_ShowGhostPreview)* | `bool` | `true` | Переопределение показа предпросмотра при удержании. |
| **`bGrabAttachedPartPicksUpAssembly`** *(bOverride_GrabAttachedPartPicksUpAssembly)* | `bool` | `true` | Поднимает ли захват присоединённой детали всю сборку целиком. |
| **`bEnableTensionDisassembly`** *(bOverride_EnableTensionDisassembly)* | `bool` | `true` | Разрешает ли двуручный отрыв деталей натяжением (HL: Alyx style). |
| **`bPreserveInitialPhysicsState`** *(bOverride_PreserveInitialPhysicsState)* | `bool` | `true` | Восстанавливать ли исходную физику детали после расстыковки. |

### Категория: Assembly (Включать только на корневом акторе / корпусе!)

| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="benableassemblytracking" class="scroll-mt-20"></span>**`bEnableAssemblyTracking`** | `bool` | `false` | Главный переключатель отслеживания комплектности сборки. |
| **`ValidationMode`** | `ESnapValidationMode` | `AllSocketsOccupied` | `AllSocketsOccupied` (все сокеты заняты) или `RequiredSocketsOccupied` (только указанные). |
| **`RequiredSocketNames`** | `TArray<FName>` | Пусто | Список имён обязательных сокетов (с выпадающим списком `GetAvailableSocketNames`). |
| **`bIsFullyAssembled`** | `bool` *(Read-only)* | `false` | Собрана ли локальная сборка/узел полностью. |

---

## События Blueprint (Events)

### Controller|Events
| Делегат | Параметры | Описание |
| :--- | :--- | :--- |
| **`OnSnapCandidateChanged`** | `bool bHasCandidate, FTransform CandidateTransform, HeldSocket, TargetSocket` | Появился или исчез целевой сокет в радиусе. |
| **`OnSnapProximityChanged`** | `float ProximityAlpha, bool bCanSnap, HeldSocket, TargetSocket` | Непрерывный тик сближения (`0.0..1.0`). |
| **`OnSnapCompleted`** | `USnapSocketComponent* HeldSocket, USnapSocketComponent* TargetSocket` | Завершение интерполяции и фиксация. |
| **`OnSnapDetached`** | *(нет)* | Отсоединение детали от сокета. |
| **`OnSnapTensionChanged`** | `float TensionAlpha` | Изменение натяжения при двуручном отрыве (`0.0..1.0`). |

### Assembly|Events
| Делегат | Параметры | Описание |
| :--- | :--- | :--- |
| **`OnSubAssemblyCompleted`** | `AActor* SubAssemblyActor, TArray<AActor*> ConnectedParts` | Выполнены условия локального узла сборки. |
| <span id="onfullassemblycompleted" class="scroll-mt-20"></span>**`OnFullAssemblyCompleted`** | `AActor* RootAssemblyActor, TArray<AActor*> AllConnectedParts` | Вся сборка со всеми подузлами готова на 100%. |
| **`OnAssemblyBroken`** | `AActor* RootActor, AActor* DetachedPart` | Из собранной конструкции удалена обязательная деталь. |

---

## Интеграция с системой захвата (Grab Integration)

PointSnap поддерживает три способа интеграции с вашей VR-системой захвата (в порядке приоритета):

1. **`ISnapGrabbableInterface` (Рекомендуется)** — реализуйте этот C++/Blueprint-интерфейс напрямую на вашем акторе **или** на любом прикреплённом компоненте захвата (`ActorComponent`). Это избавляет от рефлексии и жёсткой привязки к VR Template:
   - `IsSnapGrabbed()` — возвращает `true`, пока актор удерживается рукой игрока.
   - `GetSnapGrabbingHand()` — возвращает идентификатор руки (например, `Left`, `Right` или `None`).
   - `GetSnapGrabAttachComponent()` — опциональный `USceneComponent*` (например, `MotionControllerComponent`), к которому актор будет переприкреплён при отрыве от сокета во время удержания.
2. **Стандартный VR Template (`BP_GrabComponent`)** — определяется автоматически «из коробки» без дополнительной настройки.
3. **Ручные уведомления** — вызывайте **`NotifyGrabbed()`** и **`NotifyDropped()`** напрямую из Blueprint или C++, если нужен полностью ручной контроль.

> [!TIP]
> Если компонент захвата добавляется на актор динамически в рантайме (после `BeginPlay`), вызовите **`RefreshGrabComponents()`** на `USnapControllerComponent`, чтобы контроллер пересканировал компоненты захвата и при необходимости активировал тик.

---

## Методы управления (Handling & Assembly)

- **`NotifyGrabbed()` / `NotifyDropped()`** — ручное уведомление о захвате и отпускании (если не используется `ISnapGrabbableInterface` или `BP_GrabComponent`).
- **`RefreshGrabComponents()`** — повторно сканирует актор-владелец на наличие компонентов с `ISnapGrabbableInterface` или `BP_GrabComponent`, добавленных в рантайме.
- **`DetachFromSocket(SocketToDetach)`** — принудительное отсоединение.
- **`ResolveLogicalAssemblyRoot()`** — детерминированный поиск корневого актора всей сборки.

---

## Архитектура и производительность в рантайме

- **Smart Tick (Умный тик):** `USnapControllerComponent` автоматически отключает свой Tick на неподвижных базах (`bIsAssemblyBase` или `Mobility != Movable`) и акторах без захвата, просыпаясь только на время удержания или плавной интерполяции стыковки.
- **Сохранение масштаба при расстыковке (Dynamic Scale Preservation):** при отсоединении детали от сокета PointSnap корректно сохраняет её мировой масштаб без накопления искажений от родительского трансформа.
- **Реестр сокетов на уровне мира (`UPointSnapWorldSubsystem`):** все активные `USnapSocketComponent` регистрируются в `UWorldSubsystem`, изолированном для каждого `UWorld`. Это гарантирует безопасную работу при перезапусках PIE и Seamless Travel с автоматической очисткой при выгрузке мира.