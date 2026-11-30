# Настройка призрака (Ghost Preview) и отладка

В **PointSnap** режим предпросмотра настраивается прямо в профиле **`USnapSocketProfile`** (`GhostMode`), лимиты одновременного показа — в **Project Settings**, а визуализаторы геометрии встроены в **`USnapSocketComponent`**.

![Multi-Ghost Preview & Viewport Visualizers](./img/ghost-preview-showcase.png)

---

## 1. Режимы предпросмотра (`ESnapGhostMode`)

| Режим в UE | Описание | Демо-пример |
| :--- | :--- | :--- |
| **`Connector Cylinder`** (`Cylinder`) | Рисует процедурный 3D-цилиндр (`USnapDynamicMeshComponent`) заданного радиуса и длины на месте стыка. | **Трубопровод** — индикация соединительной муфты между фланцами. |
| **`Mesh Ghost`** (`MeshGhost`) | Проецирует полупрозрачный силуэт всей удерживаемой детали (или всей присоединённой подсборки целиком!). | **Стенд батареек** и **колёса машинки**. |
| **`None / Custom (Use Events)`** (`None`) | Отключает встроенные меши. Используйте для кастомных эффектов или систем частиц Niagara через события контроллера. | Кастомный UI / спецэффекты. |

### Настройка материалов, масштаба и динамики в профиле:
* **`GhostMaterial`** / **`ReadyToSnapMaterial`** — материалы в зоне обнаружения и при готовности к защёлкиванию *(если оставить пустыми, используются встроенные `M_SnapGhost` и `MI_SnapReady`)*.
* **`GhostScale`** — масштаб призрака (например, `1.01` или `0.99`), чтобы исключить Z-fighting при совпадении граней мешей.
* **`bScaleGhostByProximity`** и **`GhostProximityMinScale`** — плавное уменьшение/масштабирование призрака по мере приближения детали к центру сокета.
* **`bShowCylinderGhostOnBothSockets`** — в режиме `Connector Cylinder` показывает цилиндр-индикатор одновременно и на целевом, и на удерживаемом сокете.

> 💡 Подробное описание свойств призрака см. в [Справочнике профилей сокетов](../03-components/02-profile-and-matrix.md#ghostmode).

---

## 2. Мульти-призрак (Multi-Ghost Preview)

В **`UPointSnapSettings`** (раздел *Ghost Preview*) можно включить одновременное отображение силуэтов сразу для всех подходящих свободных слотов в радиусе поиска:

* **`bShowAllAvailableGhosts = true`** — игрок сразу видит призраки во всех свободных гнёздах (например, на ступицах шасси или слотах зарядного стенда).
* **`MaxVisibleGhosts = 8`** — ограничение максимального числа одновременных призраков для стабильного FPS.
* **`GhostPreviewMaxDistance = 250.0`** — радиус поиска доступных слотов вокруг удерживаемого предмета.

![Multi-Ghost Preview and Ready to Snap states](./img/multi-ghost-states.png)

> 💡 Настройки мульти-призрака см. в [Справочнике Project Settings](../03-components/01-project-settings.md#bshowallavailableghosts).

---

## 3. Отладочные гизмо во вьюпорте редактора (Debug)

В `USnapSocketComponent` встроены лёгкие процедурные визуализаторы, позволяющие выставить точную геометрию сокетов прямо в окне Blueprint или уровня:

* **`bDrawArrow`** (`ArrowSize`, `ArrowColor`) — 3D-стрелка направления оси стыковки (+X Forward).
* **`bShowGhost`** — отображение процедурной муфты прямо в окне редактора без запуска игры.
* **`bDrawSearchRadius`** / **`bDrawSnapRadius`** — визуальные сферы зоны поиска и захвата.
* **`bDrawAngleToleranceCone`** — конус допустимого углового отклонения стыковки.

![Socket Editor Debug Gizmos](./img/socket-debug-gizmos.png)

> 💡 Параметры отладочных гизмо см. в [Справочнике Snap Socket Component](../03-components/03-snap-socket.md#bdrawarrow).
