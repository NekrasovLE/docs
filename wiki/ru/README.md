---
order: 0
---

# 🧲 PointSnap — Документация плагина

Добро пожаловать в официальную документацию **PointSnap** для Unreal Engine 5!

![Демонстрация PointSnap VR — Трубы, Модульная машинка, Зарядная станция](./img/pointsnap-showcase.gif)

> [!TIP]
> **Маркетплейс Epic Games FAB & Поддержка:**  
> Приобрести плагин можно на [странице автора на FAB](https://www.fab.com/sellers/NekrasovLE). Вопросы и баг-репорты принимаются в [GitHub Issues](https://github.com/NekrasovLE/PointSnapDemo/issues).

---

## О плагине

**PointSnap** — это высокопроизводительная Data-Driven система для физической стыковки и модульной сборки конструкций в Unreal Engine 5, созданная специально для VR-проектов.

Ключевые особенности:
- **Zero-Code & Data-Driven:** все параметры радиусов, углов, вращения, призраков и звуков задаются один раз в ассетах **`USnapSocketProfile`** и централизованной **2D-Матрице взаимодействия**.
- **VR-хэндлинг (HL: Alyx style):** удержание сборки за любую деталь, двуручное натяжение при отрыве, мульти-призрак всех доступных гнёзд.

---

## Навигация по документации

### 🚀 [Quick Start](./01-quick-start.md)
Запуск первой механики стыковки за 60 секунд на базе `DA_DefaultSocketProfile`.

### ✨ [Механики и возможности](./02-features.md)
Визуальный обзор возможностей на базе VR-сценариев (трубопровод, стенд батареек, модульные сборки):
- **[Профили сокетов и типы стыковки](./02-features/01-connection-and-profiles.md)** — концепция профилей, роли, свобода вращения (`Free360`, `Fixed`, `Stepped`) и 2D-Матрица.
- **[Настройка призрака (Ghost Preview) и отладка](./02-features/02-ghost-and-visualizers.md)** — режимы `Connector Cylinder` и `Mesh Ghost`, мульти-призрак и гизмо во вьюпорте.
- **[Звуковой и тактильный отклик](./02-features/03-audio-and-haptics.md)** — звуки, хаптики и физическое сопротивление отрыву (`DetachTensionDistance`).
- **[Проверка и завершение сборки](./02-features/04-assembly-validation.md)** — отслеживание готовности конструкции (`OnFullAssemblyCompleted`) и сценарии валидации составных сборок.

### 📚 [Справочник (API & Settings)](./03-components.md)
Техническое описание всех параметров и C++/Blueprint API:
- **[Project Settings](./03-components/01-project-settings.md)** — `UPointSnapSettings`
- **[Socket Profile & Matrix](./03-components/02-profile-and-matrix.md)** — `USnapSocketProfile`, `USnapInteractionMatrix`
- **[Snap Socket](./03-components/03-snap-socket.md)** — `USnapSocketComponent`
- **[Snap Controller](./03-components/04-snap-controller.md)** — `USnapControllerComponent`
- **[Function Library](./03-components/05-function-library.md)** — `UPointSnapFunctionLibrary`