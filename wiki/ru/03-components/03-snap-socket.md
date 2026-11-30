# Snap Socket

Компонент точки физической стыковки (`USnapSocketComponent`). Наследуется от `USceneComponent`. Местоположение и ось Forward (+X) задают точку и направление соединения.

---

## Свойства панели Details

### Категория: Identification

| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="socketprofile" class="scroll-mt-20"></span>**`SocketProfile`** | `USnapSocketProfile*` | `nullptr` | Профиль сокета. Если не указан, берётся `DefaultSocketProfile` из Project Settings. |
| <span id="socketrole" class="scroll-mt-20"></span>**`SocketRole`** | `ESocketRole` | `Receiver` | Роль: `Receiver` (гнездо) или `Plug` (штекер). Автоматически скрывается, если в профиле `bIsDirectional = false`. |

### Категория: Debug

| Параметр | Тип в C++ | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| <span id="bshowghost" class="scroll-mt-20"></span>**`bShowGhost`** | `bool` | `true` | Превью 3D-цилиндра прямо во вьюпорте редактора (активно только при `GhostMode = Cylinder`). |
| <span id="bdrawarrow" class="scroll-mt-20"></span>**`bDrawArrow`** | `bool` | `true` | Отображать ли постоянную процедурную 3D-стрелку направления (+X) в редакторе. |
| **`ArrowSize`** | `float` | `1.0` | Размер стрелки вьюпорта (`0.1..10.0`). |
| **`ArrowColor`** | `FColor` | `(0, 220, 255)` | Цвет стрелки направления. |
| <span id="bdrawsearchradius" class="scroll-mt-20"></span>**`bDrawSearchRadius`** | `bool` | `false` | Рисовать отладочную сферу `SearchRadius` во вьюпорте. |
| <span id="bdrawsnapradius" class="scroll-mt-20"></span>**`bDrawSnapRadius`** | `bool` | `false` | Рисовать отладочную сферу `SnapRadius` во вьюпорте. |
| **`bDrawAngleToleranceCone`** | `bool` | `false` | Рисовать конус допустимого угла `AngleToleranceDegrees`. |

![Socket Editor Debug Gizmos](./img/socket-debug-gizmos.png)

### Состояние и события (`Socket|State`, `Socket|Events`)

| Элемент | Тип / Сигнатура | Описание |
| :--- | :--- | :--- |
| **`bIsOccupied`** | `bool` *(BlueprintReadOnly)* | Занят ли сокет другой деталью. |
| **`ConnectedComponent`** | `TWeakObjectPtr<USnapSocketComponent>` | Ссылка на сокет, с которым сейчас установлено соединение. |
| **`OnSnapSocketConnected`** | `(USnapSocketComponent* ConnectedSocket)` | Вызывается в момент фиксации соединения. |
| **`OnSnapSocketDisconnected`** | `()` | Вызывается при расстыковке. |

---

## Основные методы API

- **`GetEffectiveProfile()`** — возвращает `SocketProfile` или фолбэк `DefaultSocketProfile`.
- **`GetSnapRadius()` / `GetSearchRadius()` / `GetAngleToleranceDegrees()` / `GetRollMode()` / `GetRollSnapSteps()`** — геттеры из эффективного профиля.
- **`SnapTo(USnapSocketComponent* TargetSocket)`** — принудительно соединить с целевым сокетом.
- **`Unsnap()`** — разорвать текущее соединение.
- **`IsCompatibleWith(OtherSocket)`** — проверка совместимости по матрице и ролям.
- **`IsFacing(OtherSocket)`** — проверка встречной ориентации осей +X.
- **`CalculateDockingActorTransform(TargetSocket)`** — расчёт World Transform для идеальной стыковки.