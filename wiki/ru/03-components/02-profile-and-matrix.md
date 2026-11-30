# Socket Profile & Interaction Matrix

DataAsset-ассеты **`USnapSocketProfile`** и **`USnapInteractionMatrix`** задают правила физики, геометрии, визуала и совместимости сокетов.

---

## USnapSocketProfile

Создаётся через **Content Browser → Add → Miscellaneous → Data Asset → PointSnap Socket Profile**.

![Socket Profile Asset](./img/socket-profile-asset.png)

### Identification
| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="bisdirectional" class="scroll-mt-20"></span>**`bIsDirectional`** | `bool` | `true` | Если `true` — сокет требует роль `Plug` или `Receiver`. Если `false` — симметричный (`Bidirectional`). |

### Geometry & Magnetics
| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="snapradius" class="scroll-mt-20"></span>**`SnapRadius`** | `float` | `10.0` | Радиус (см), внутри которого деталь готова к фиксации при отпускании. |
| <span id="searchradius" class="scroll-mt-20"></span>**`SearchRadius`** | `float` | `20.0` | Радиус (см) обнаружения кандидатов и начала расчёта `ProximityAlpha`. |
| **`AngleToleranceDegrees`** | `float` | `45.0` | Максимально допустимое отклонение встречных осей +X (в градусах, `1..90`). |
| <span id="rollmode" class="scroll-mt-20"></span>**`RollMode`** | `ESocketRollMode` | `Fixed` | Свобода вращения вокруг оси +X: `Fixed`, `Stepped`, `Free360`. |
| **`RollSnapSteps`** | `int32` | `4` | Число шагов поворота для режима `Stepped` (доступно при `RollMode == Stepped`). |

### Ghost
| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="ghostmode" class="scroll-mt-20"></span>**`GhostMode`** | `ESnapGhostMode` | `Cylinder` | Режим предпросмотра: `None / Custom (Use Events)` (`None`), `Connector Cylinder` (`Cylinder`), `Mesh Ghost` (`MeshGhost`). |
| **`ConnectorCylinderRadius`** | `float` | `2.0` | Радиус процедурного 3D-цилиндра (см) при `GhostMode == Cylinder`. |
| **`ConnectorCylinderLength`** | `float` | `4.0` | Длина процедурного 3D-цилиндра (см) при `GhostMode == Cylinder`. |
| **`GhostMaterial`** | `UMaterialInterface*` | `nullptr` *(fallback: `M_SnapGhost`)* | Материал призрака в зоне обнаружения. Если не указан, используется встроенный `M_SnapGhost`. |
| **`ReadyToSnapMaterial`** | `UMaterialInterface*` | `nullptr` *(fallback: `MI_SnapReady`)* | Материал призрака при готовности к защёлкиванию. Если не указан, используется встроенный `MI_SnapReady`. |
| **`GhostScale`** | `float` | `1.0` | Множитель масштаба призрака (`0.1..5.0`) для защиты от Z-fighting. |
| **`bScaleGhostByProximity`** | `bool` | `false` | Если `true`, призрак плавно масштабируется от `GhostScale` до `GhostProximityMinScale` по мере сближения в пределах `SnapRadius`. |
| **`GhostProximityMinScale`** | `float` | `0.5` | Целевой масштаб призрака в центре сокета (`ProximityAlpha = 1.0`, доступно при `bScaleGhostByProximity = true`). |
| **`bShowCylinderGhostOnBothSockets`** | `bool` | `false` | В режиме `Cylinder` отображает цилиндр-призрак одновременно на целевом и на удерживаемом сокете. |

### Default Feedback
| Параметр | Тип в C++ | Описание |
| :--- | :--- | :--- |
| <span id="defaultsnapsound" class="scroll-mt-20"></span>**`DefaultSnapSound`** | `USoundBase*` | Звук фиксации по умолчанию. |
| **`DefaultDetachSound`** | `USoundBase*` | Звук отсоединения по умолчанию. |
| **`DefaultSnapHaptic`** | `UHapticFeedbackEffect_Base*` | Тактильный импульс при фиксации. |
| **`DefaultDetachHaptic`** | `UHapticFeedbackEffect_Base*` | Тактильный импульс при отсоединении. |

---

<span id="usnapinteractionmatrix" class="scroll-mt-20"></span>

## USnapInteractionMatrix & FSnapPairInteractionRule

Ассет **`PointSnap Interaction Matrix`** хранит 2D-таблицу правил для пар профилей (`ProfileA` ↔ `ProfileB`):

![2D Interaction Matrix Editor](./img/interaction-matrix-2d.png)

| Поле `FSnapPairInteractionRule` | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| **`ProfileA` / `ProfileB`** | `TSoftObjectPtr<USnapSocketProfile>` | — | Пара профилей (порядок не важен). |
| **`bCanConnect`** | `bool` | `true` | Разрешена ли стыковка между этими профилями. |
| **`DetachTensionDistance`** | `float` | `18.0` | Усилие отрыва (см) при разведении рук для этой пары. |
| **`SnapSound` / `DetachSound`** | `USoundBase*` | `nullptr` | Переопределение звуков для данной пары. |
| **`SnapHaptic` / `DetachHaptic`** | `UHapticFeedbackEffect_Base*` | `nullptr` | Переопределение тактильной отдачи для данной пары. |