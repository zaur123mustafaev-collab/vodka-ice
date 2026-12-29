use super::tests::test_view;
use super::*;

/// Where the drawn picture has the point the screen shows at `(x, y)`.
fn source(rows: [f32; 9], x: f32, y: f32) -> [f32; 2] {
    let at = |i: usize| x * rows[i] + y * rows[i + 3] + rows[i + 6];
    [at(0) / at(2), at(1) / at(2)]
}

#[test]
fn a_turn_brings_what_lies_there_to_the_middle() {
    let view = test_view([5.0, 6.0, 2.0], 0.0, 0.0);
    let still = follow_rows(&view, [0.0; 2]).unwrap();
    for (x, y) in [(0.0, 0.0), (0.7, -0.4), (-1.0, 1.0)] {
        let [sx, sy] = source(still, x, y);
        assert!((sx - x).abs() < 1e-5 && (sy - y).abs() < 1e-5);
    }
    // Turning right shows in the middle what was right of it, by the tangent.
    let turn = 3.0_f64.to_radians();
    let [x, y] = source(follow_rows(&view, [turn, 0.0]).unwrap(), 0.0, 0.0);
    assert!((f64::from(x) - turn.tan()).abs() < 1e-4 && y.abs() < 1e-4, "{x} {y}");
    let [x, y] = source(follow_rows(&view, [0.0, turn]).unwrap(), 0.0, 0.0);
    assert!(x.abs() < 1e-4 && y > 0.0, "{x} {y}");
}

#[test]
fn both_pictures_of_a_steady_turn_are_led_alike() {
    // 400 counts to a frame; the generated picture is shown half a frame earlier.
    let (scale, limit) = ([2e-4, -2e-4], 0.2);
    let (frame, middle) = ([1000.0, 0.0], [800.0, 0.0]);
    let kept = follow_turn(scale, frame, (1500, 0), limit);
    let generated = follow_turn(scale, middle, (1300, 0), limit);
    assert!((kept[0] - generated[0]).abs() < 1e-9 && kept[0] > 0.0);
    // A hand at rest leaves both as they are, and a flick stays in reach.
    assert_eq!(follow_turn(scale, frame, (1000, 0), limit), [0.0; 2]);
    let flick = follow_turn(scale, frame, (90_000, 50_000), 0.07);
    assert!(flick[0].hypot(flick[1]) <= 0.07 && flick[0] > 0.0 && flick[1] < 0.0);
}

#[test]
fn reach_follows_the_seat_and_the_zoom() {
    let on = |first, vehicle| ConsumedInput { first, vehicle, ..Default::default() };
    let first = follow_limit(&on(true, false), 1.0);
    assert!(first > follow_limit(&on(false, false), 1.0));
    assert!(follow_limit(&on(false, false), 1.0) > follow_limit(&on(false, true), 1.0));
    assert!(first > follow_limit(&on(true, false), 0.4));
}
