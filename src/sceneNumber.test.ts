import { describe, it, expect } from "vitest";
import { nextSceneNumber } from "./sceneNumber";

describe("nextSceneNumber", () => {
  it("starts at 1", () => {
    expect(nextSceneNumber([])).toBe("1");
  });

  it("continues after the highest number", () => {
    expect(nextSceneNumber(["1", "2", "3"])).toBe("4");
  });

  it("does not repeat a number after a scene is deleted", () => {
    expect(nextSceneNumber(["1", "3"])).toBe("4");
  });

  it("reads the number part of labels like 12A", () => {
    expect(nextSceneNumber(["12A", "5"])).toBe("13");
  });

  it("compares as numbers, not text", () => {
    expect(nextSceneNumber(["9", "10"])).toBe("11");
  });

  it("ignores values that are not numbers", () => {
    expect(nextSceneNumber(["A", "B", ""])).toBe("1");
  });
});