# Ice Turn

Ice Turn makes the camera follow the mouse at the rate of the pictures you see, not of the frames the game draws. It is new in Vodka Ice 2.0.0 and works together with FSR frame generation.

*[По-русски](#по-русски)*

## The problem

At 20 drawn frames a second the game reads the mouse 20 times a second. FSR frame generation adds a picture between every two, but it knows nothing of the mouse: the view still answers late, and a turn comes in steps. A mouse makes this much easier to feel than a controller stick does.

## What it does

Right before each picture is shown, drawn or generated, Ice Turn

1. reads where the mouse is now,
2. works out how far it has moved since the picture's own view: for a drawn picture that is the input the frame was made from, for a generated one the point halfway between two frames,
3. turns the picture by that angle,
4. lays the interface over it unturned, so the HUD, map and crosshair stay still.

With 20 drawn frames and FSR 2x the view follows the hand about 40 times a second.

The angle per mouse count is learned from the game's own camera while you play, so it follows your sensitivity, zoom and inverted axis. It takes a few seconds of moving the mouse. During cutscenes, menus and locked cameras nothing is turned.

## What it does not do

- It adds no frames. Cars, people and your own steps move as often as before. Only turning gets smoother.
- It knows no depth. Past the edge of the picture there is nothing to show, so a narrow mirrored strip can appear there on a fast flick. The turn is limited to 4 degrees on foot in first person, less in third person and in vehicles.
- Your character or weapon can sway a little while you turn.
- It follows the mouse only, not a controller stick.
- It needs the interface on a plane of its own, as with the Series S profile. Without one it stays off.

## Turning it on

**F10 → Graphics → Reflex 2 Frame Warp → On**, with **Frame generation** on and **Frame generator** set to **FSR**. It can be switched while playing. It is off by default.

With DLSS frame generation, or without frame generation, the same switch runs NVIDIA Reflex 2 Frame Warp instead, as in Vodka Continued.

## Measured so far

One PC only: i7-9700K, RTX 2070 SUPER, 1080p, about 20 drawn frames a second. In a session on 29 December 2026 the turns within ten seconds averaged 0.1 to 1.5 degrees a picture, 2.5 at most. The player who tested it found turning clearly smoother. There is no measurement of the delay yet, and no test on AMD or Intel cards.

## Where the idea comes from

Turning a finished picture to the newest input is known from VR headsets as reprojection or timewarp, and from NVIDIA Reflex 2 Frame Warp. The mouse calibration and camera tracking used here were already in Vodka Continued for Reflex 2, with work by @NebulaeTUT, tomk134 (`vodka-fw`) and chasmlol (`reflex2-framewarp-reshade`). New here is the path for FSR's drawn and generated pictures. It uses no NVIDIA library.

The code is `Follow` in [`crates/larp-gpu/src/framewarp.rs`](../crates/larp-gpu/src/framewarp.rs), `Presenting::show` in [`dlssfg.rs`](../crates/larp-gpu/src/dlssfg.rs) and the `turned` shader in [`planes.rs`](../crates/larp-gpu/src/planes.rs).

---

## По-русски

**Ice Turn** доворачивает каждый кадр за мышью прямо перед показом, поэтому камера идёт за рукой плавно даже при 20 FPS.

Обычно игра читает мышь только в настоящих кадрах, 20 раз в секунду. Генерация FSR дорисовывает кадры между ними, но про мышь не знает, поэтому поворот рвётся и запаздывает. Ice Turn перед показом **каждого** кадра, настоящего и дорисованного, смотрит, где мышь сейчас, и поворачивает картинку туда. Интерфейс и прицел остаются на месте. При 20 настоящих кадрах и FSR 2x камера отвечает руке около 40 раз в секунду.

**Как включить:** F10 → Graphics → Reflex 2 Frame Warp → On. Генерация кадров должна быть включена, генератор: FSR. Потом несколько секунд подвигай мышью, чтобы программа выучила твою чувствительность.

**Чего не умеет:** настоящих FPS не добавляет, при резком рывке у края может мелькнуть зеркальная полоска, персонаж может слегка покачиваться, геймпад пока не поддерживается. Проверено только на одном ПК.
