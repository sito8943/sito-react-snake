import { describe, it, expect } from "vitest";
import {
  DirectionEnum,
  jsMoveDown,
  jsMoveUp,
  jsMoveRight,
  jsMoveLeft,
  type Point,
} from "../../utils/move";

const twoSegmentSnake: Point[] = [
  { y: 5, x: 5 },
  { y: 4, x: 5 },
];

describe("DirectionEnum", () => {
  it("has four directions", () => {
    expect(DirectionEnum.Up).toBe(1);
    expect(DirectionEnum.Right).toBe(2);
    expect(DirectionEnum.Down).toBe(3);
    expect(DirectionEnum.Left).toBe(4);
  });
});

describe("jsMoveDown", () => {
  it("moves the head down by 1", () => {
    const result = jsMoveDown([...twoSegmentSnake], DirectionEnum.Down);
    expect(result[0]).toEqual({ y: 6, x: 5 });
  });

  it("the tail follows the previous head position", () => {
    const result = jsMoveDown([...twoSegmentSnake], DirectionEnum.Down);
    expect(result[1]).toEqual({ y: 5, x: 5 });
  });

  it("preserves snake length", () => {
    const result = jsMoveDown([...twoSegmentSnake], DirectionEnum.Down);
    expect(result).toHaveLength(2);
  });
});

describe("jsMoveUp", () => {
  it("moves the head up by 1", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 6, x: 5 },
    ];
    const result = jsMoveUp(snake, DirectionEnum.Up);
    expect(result[0]).toEqual({ y: 4, x: 5 });
  });

  it("the tail follows the previous head position", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 6, x: 5 },
    ];
    const result = jsMoveUp(snake, DirectionEnum.Up);
    expect(result[1]).toEqual({ y: 5, x: 5 });
  });
});

describe("jsMoveRight", () => {
  it("moves the head right by 1", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 5, x: 4 },
    ];
    const result = jsMoveRight(snake, DirectionEnum.Right);
    expect(result[0]).toEqual({ y: 5, x: 6 });
  });

  it("the tail follows the previous head position", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 5, x: 4 },
    ];
    const result = jsMoveRight(snake, DirectionEnum.Right);
    expect(result[1]).toEqual({ y: 5, x: 5 });
  });
});

describe("jsMoveLeft", () => {
  it("moves the head left by 1", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 5, x: 6 },
    ];
    const result = jsMoveLeft(snake, DirectionEnum.Left);
    expect(result[0]).toEqual({ y: 5, x: 4 });
  });

  it("the tail follows the previous head position", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 5, x: 6 },
    ];
    const result = jsMoveLeft(snake, DirectionEnum.Left);
    expect(result[1]).toEqual({ y: 5, x: 5 });
  });
});

describe("longer snake movement", () => {
  it("each segment follows the one ahead of it", () => {
    const snake: Point[] = [
      { y: 5, x: 5 },
      { y: 4, x: 5 },
      { y: 3, x: 5 },
    ];
    const result = jsMoveDown(snake, DirectionEnum.Down);
    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({ y: 6, x: 5 });
    expect(result[1]).toEqual({ y: 5, x: 5 });
    expect(result[2]).toEqual({ y: 4, x: 5 });
  });
});
