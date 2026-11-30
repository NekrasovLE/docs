---
order: 1
icon: start
---

# Quick Start

Интеграция механики стыковки в ваш проект за 60 секунд без единой строчки кода.

> [!NOTE]
> **Демонстрационная сцена плагина:**  
> В демо-проекте представлены 3 VR-сценария:  
> 1. **Трубопроводная система:** пошаговый поворот `Stepped`, симметричные сокеты и цилиндрический призрак (`Cylinder`).  
> 2. **Модульная машинка:** сборка шасси, 4 колёс (`Free360`) и аккумулятора с валидацией готовности (`OnFullAssemblyCompleted` / `OnAssemblyBroken`).  
> 3. **Стенд зарядки/разрядки батареек:** мульти-призрак на все свободные слоты и общая батарейка, совместимая с машинкой.  
>
> ![PointSnap Demo Showcase](./img/quick-start-demo.gif)

---

## Пошаговая настройка за 60 секунд

> [!TIP]
> **Установка:** Включите плагин **PointSnap** в *Edit → Plugins* и перезапустите редактор *(поддерживаются Unreal Engine 5, платформы Win64 и Android VR)*.

### Шаг 1. Добавьте компоненты в Blueprint
1. Откройте Blueprint вашего интерактивного предмета (труба, батарейка или деталь машинки).
2. Нажмите **`Add Component`** → добавьте **[`USnapControllerComponent`](./03-components/04-snap-controller.md)** *(отвечает за захват, предпросмотр и физику стыковки)*.
3. Нажмите **`Add Component`** → добавьте **[`USnapSocketComponent`](./03-components/03-snap-socket.md)** и прикрепите его дочерним к основному **Mesh Component** (Static или Skeletal).
4. **Система захвата:** стандартный `BP_GrabComponent` из Unreal VR Template определяется автоматически. Для кастомной VR-системы реализуйте **[`ISnapGrabbableInterface`](./03-components/04-snap-controller.md#интеграция-с-системой-захвата-grab-integration)**.

![Quick Start Step 1 Components](./img/quick-start-step1-components.png)

### Шаг 2. Настройте профиль и роль сокета
Выделите добавленный `USnapSocketComponent` и откройте панель **Details → Identification**:
1. В поле **[`SocketProfile`](./03-components/03-snap-socket.md#socketprofile)** выберите ассет профиля *(если оставить пустым, автоматически применится `DA_DefaultSocketProfile` из параметра [`DefaultSocketProfile`](./03-components/01-project-settings.md#defaultsocketprofile) в Project Settings → Plugins → PointSnap)*.
2. Укажите **[`SocketRole`](./03-components/03-snap-socket.md#socketrole)**:
   - **База** (стенд батареек, шасси машинки): `Receiver` (Гнездо).
   - **Прикрепляемая деталь** (батарейка, колесо): `Plug` (Штекер).
   - **Симметричные узлы** (трубы): если в выбранном профиле отключён флаг **[`bIsDirectional`](./03-components/02-profile-and-matrix.md#bisdirectional)**, сокет работает как универсальный, и поле `SocketRole` скроется автоматически.

![Quick Start Step 2 Profile](./img/quick-start-step2-profile.png)

### Шаг 3. Разместите сокет во вьюпорте
1. Переместите `USnapSocketComponent` в точку стыковки.
2. Поверните его так, чтобы голубая 3D-стрелка указывала наружу вдоль оси стыковки (+X Forward).
3. Чтобы видеть зону захвата прямо в редакторе, включите в **Details → Debug** у сокета параметры **[`bShowGhost`](./03-components/03-snap-socket.md#bshowghost)** и **[`bDrawSnapRadius`](./03-components/03-snap-socket.md#bdrawsnapradius)**.

![Quick Start Step 3 Viewport](./img/quick-start-step3-viewport.png)

### Шаг 4. Проверьте в игре
Запустите уровень (PIE). Возьмите деталь с ролью `Plug` и поднесите к `Receiver`:
* В радиусе поиска ([`GhostPreviewMaxDistance`](./03-components/01-project-settings.md#ghostpreviewmaxdistance) в *Project Settings → Plugins → PointSnap*) появится силуэт предпросмотра.
* Отпустите деталь — она плавно дотянется за время [`SnapDuration`](./03-components/04-snap-controller.md#snapduration) *(настраивается в *Project Settings* или переопределяется в `USnapControllerComponent`)* и зафиксируется.

> [!NOTE]
> **Автоматическая изоляция коллизий Chaos Physics:**  
> После защёлкивания PointSnap автоматически отключает взаимные коллизии между соединёнными акторами, исключая физические рывки и «улетание» деталей.

---

## Решение проблем / FAQ

- **Детали не стыкуются, даже если поднести их вплотную:** Проверьте направление голубой 3D-стрелки (`+X` Forward) у обоих `USnapSocketComponent`. Стрелки должны смотреть **наружу** из детали, чтобы при стыковке оси `+X` были направлены **навстречу друг другу**.
- **Призрак предпросмотра не появляется между двумя направленными сокетами:** Проверьте `SocketRole` у обоих сокетов. Если в профиле включён флаг `bIsDirectional`, **`Plug`** стыкуется только с **`Receiver`** (пары `Plug` + `Plug` и `Receiver` + `Receiver` игнорируются).
- **Два разных профиля не соединяются друг с другом:** Откройте **2D-Матрицу взаимодействия** (`USnapInteractionMatrix` в *Project Settings → Plugins → PointSnap*) и убедитесь, что ячейка на пересечении этих двух ассетов `USnapSocketProfile` включена.
- **Актор не показывает призрак при захвате:** Проверьте параметр **Mobility** у корневого компонента. Акторы с `Mobility != Movable` (`Static` или `Stationary`) автоматически считаются неподвижной базой (`bIsAssemblyBase`) — они принимают детали, но сами не ищут кандидатов.
- **Захват не определяется на кастомном VR-акторе или динамически добавленном компоненте:** Реализуйте интерфейс [`ISnapGrabbableInterface`](./03-components/04-snap-controller.md#интеграция-с-системой-захвата-grab-integration) на акторе или компоненте захвата (рекомендуется), либо вызывайте `NotifyGrabbed()` / `NotifyDropped()` вручную. Если компонент захвата добавляется в рантайме после `BeginPlay`, вызовите **`RefreshGrabComponents()`** на `USnapControllerComponent`.
- **Деталь стыкуется под неожиданным углом поворота (Roll):** Проверьте параметр `RollMode` (`Free360`, `Fixed`, `Stepped`) в назначенном `USnapSocketProfile` и убедитесь, что локальная ось `+Z` (Up) сокета направлена вверх.

---

## Что изучить дальше
- **[Профили сокетов и типы стыковки](./02-features/01-connection-and-profiles.md)** — как настроить, какие детали могут стыковаться друг с другом.
- **[Настройка призрака (Ghost Preview) и отладка](./02-features/02-ghost-and-visualizers.md)** — как переключиться между силуэтом меша (`MeshGhost`) и цилиндром (`Connector Cylinder`).