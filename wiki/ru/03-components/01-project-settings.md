# Project Settings

Глобальные настройки плагина (`UPointSnapSettings`). Находятся в редакторе: **Edit → Project Settings → Plugins → PointSnap**.

---

## Категория: Defaults

| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="defaultsocketprofile" class="scroll-mt-20"></span>**`DefaultSocketProfile`** | `TSoftObjectPtr<USnapSocketProfile>` | `DA_DefaultSocketProfile` | Профиль, который используется сокетами, если `SocketProfile` у них не задан явно. |
| <span id="defaultsnapduration" class="scroll-mt-20"></span>**`DefaultSnapDuration`** | `float` | `0.22` | Время плавной доводки детали при отпускании (в секундах). |
| <span id="defaultdetachtensiondistance" class="scroll-mt-20"></span>**`DefaultDetachTensionDistance`** | `float` | `18.0` | Дистанция разведения рук (в см) для отсоединения детали натяжением. |
| **`bDefaultGrabAttachedPartPicksUpAssembly`** | `bool` | `true` | Поднимать ли всю сборку целиком при захвате любой её детали. |
| **`bDefaultEnableTensionDisassembly`** | `bool` | `true` | Разрешить ли двуручный отрыв натяжением по умолчанию. |
| **`bDefaultPreserveInitialPhysicsState`** | `bool` | `true` | Сохранять и восстанавливать ли исходное состояние физики и коллизий детали при отсоединении. |

---

## Категория: Ghost Preview

| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| **`bDefaultShowGhostPreview`** | `bool` | `true` | Показывать ли призрак предпросмотра по умолчанию. |
| <span id="bshowallavailableghosts" class="scroll-mt-20"></span>**`bShowAllAvailableGhosts`** | `bool` | `true` | Отображать призраки сразу во всех подходящих слотах, а не только в ближайшем. |
| **`MaxVisibleGhosts`** | `int32` | `8` | Максимальное количество одновременно отображаемых призраков на один контроллер (`1..32`). |
| <span id="ghostpreviewmaxdistance" class="scroll-mt-20"></span>**`GhostPreviewMaxDistance`** | `float` | `250.0` | Максимальный радиус (см) поиска сокетов для показа призрака. |

---

## Категория: Interaction Matrix

| Параметр | Тип в C++ | Описание |
| :--- | :--- | :--- |
| **`DefaultInteractionMatrix`** | `TSoftObjectPtr<USnapInteractionMatrix>` | Внешний ассет матрицы (если указан, его правила имеют приоритет над `InlineRules`). |
| **`RegisteredProfiles`** | `TArray<TSoftObjectPtr<USnapSocketProfile>>` | Список профилей, образующих строки и столбцы встроенной 2D-матрицы. |
| **`InlineRules`** | `TArray<FSnapPairInteractionRule>` | Правила совместимости пар, настраиваемые прямо в Project Settings. |