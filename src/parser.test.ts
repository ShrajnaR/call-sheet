import { describe, it, expect } from "vitest";
import { parseCast, parseScenes } from "./parser";

describe("parseScenes", () => {
  it("reads a fully labelled line", () => {
    const { items, skipped } = parseScenes(
      "Scene 21A - INT. TEA SHOP - DAY - Sunny argues with the shopkeeper - 2:00 PM",
    );
    expect(skipped).toEqual([]);
    expect(items).toEqual([
      {
        number: "21A",
        heading: "INT. TEA SHOP - DAY",
        description: "Sunny argues with the shopkeeper",
        time: "14:00",
      },
    ]);
  });

  it("reads pipe-separated lines with the time first", () => {
    const { items } = parseScenes(
      "7:30 AM | 9 | EXT. BEACH ROAD - DAWN | Devika cycles to the harbour",
    );
    expect(items).toEqual([
      {
        number: "9",
        heading: "EXT. BEACH ROAD - DAWN",
        description: "Devika cycles to the harbour",
        time: "07:30",
      },
    ]);
  });

  it("reads a scene number followed by a dot", () => {
    const { items } = parseScenes("12A. 9:30 AM Asha finds the letter");
    expect(items).toEqual([
      { number: "12A", heading: "", description: "Asha finds the letter", time: "09:30" },
    ]);
  });

  it("reads comma-separated lines and compact times", () => {
    const { items } = parseScenes("Scene 9, 7:30am, Devika cycles");
    expect(items).toEqual([
      { number: "9", heading: "", description: "Devika cycles", time: "07:30" },
    ]);
  });

  it("treats times without AM or PM as 24-hour", () => {
    const { items } = parseScenes("9 - 14:30 - Tea");
    expect(items).toEqual([
      { number: "9", heading: "", description: "Tea", time: "14:30" },
    ]);
  });

  it("keeps headings that have no time of day", () => {
    const { items } = parseScenes("5 | EXT. HARBOUR | Boats return");
    expect(items).toEqual([
      { number: "5", heading: "EXT. HARBOUR", description: "Boats return", time: "" },
    ]);
  });

  it("uppercases headings", () => {
    const { items } = parseScenes("3 | int. kitchen - day | Asha");
    expect(items[0].heading).toBe("INT. KITCHEN - DAY");
    expect(items[0].number).toBe("3");
    expect(items[0].description).toBe("Asha");
  });

  it("strips bullets and ignores blank lines", () => {
    const { items } = parseScenes("- 9 | 07:30 | Devika\n\n- 15 | 11:00 | Net");
    expect(items.map((s) => s.number)).toEqual(["9", "15"]);
    expect(items.map((s) => s.time)).toEqual(["07:30", "11:00"]);
  });

  it("skips lines it cannot read and reports them", () => {
    const { items, skipped } = parseScenes(
      "Shooting schedule\nScene 9 | 07:30 | Devika\nLunch break",
    );
    expect(items).toHaveLength(1);
    expect(skipped).toEqual(["Shooting schedule", "Lunch break"]);
  });

  it("ignores impossible times", () => {
    const { items } = parseScenes("Scene 3 - 25:00 - Hall");
    expect(items[0].time).toBe("");
    expect(items[0].number).toBe("3");
  });

  it("returns nothing for empty input", () => {
    expect(parseScenes("")).toEqual({ items: [], skipped: [] });
    expect(parseScenes("  \n \n")).toEqual({ items: [], skipped: [] });
  });
});

describe("parseCast", () => {
  it("reads 'Name as Character' with a time", () => {
    const { items } = parseCast("Anjana Menon as Devika - 6:00 AM");
    expect(items).toEqual([
      { name: "Anjana Menon", character: "Devika", callTime: "06:00", note: "" },
    ]);
  });

  it("reads 'Name (Character)' with a note", () => {
    const { items } = parseCast("Thomas Kurian (Appachan) - 9:00 AM - Silver wig fitting");
    expect(items).toEqual([
      {
        name: "Thomas Kurian",
        character: "Appachan",
        callTime: "09:00",
        note: "Silver wig fitting",
      },
    ]);
  });

  it("reads comma-separated fields", () => {
    const { items } = parseCast("Rohan Varghese, Sunny, 10:00 AM");
    expect(items).toEqual([
      { name: "Rohan Varghese", character: "Sunny", callTime: "10:00", note: "" },
    ]);
  });

  it("puts extra fields in the note", () => {
    const { items } = parseCast("Asha, Meera, 6:00 AM, Wig fitting first");
    expect(items[0].note).toBe("Wig fitting first");
    expect(items[0].callTime).toBe("06:00");
  });

  it("accepts a bare name", () => {
    const { items } = parseCast("Ravi Menon");
    expect(items).toEqual([{ name: "Ravi Menon", character: "", callTime: "", note: "" }]);
  });

  it("skips header lines and reports them", () => {
    const { items, skipped } = parseCast("Cast:\nAnjana Menon as Devika");
    expect(items).toHaveLength(1);
    expect(skipped).toEqual(["Cast:"]);
  });
});