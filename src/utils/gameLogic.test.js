import { describe, expect, it } from "vitest";
import { getNextPosition, getPositionLabel } from "./gameLogic";

describe("getNextPosition", () => {
  it("bergerak maju sesuai jumlah langkah", () => {
    expect(getNextPosition(10, 3)).toBe(13);
  });

  it.each([
    [1, 1, 38],
    [6, 1, 14],
    [7, 1, 31],
    [14, 1, 26],
    [27, 1, 84],
    [15, 1, 6],
    [39, 1, 11],
    [61, 1, 19],
    [63, 1, 60],
    [98, 1, 80],
  ])(
    "dari posisi %i dengan langkah %i berakhir di %i",
    (currentPosition, steps, expected) => {
      expect(getNextPosition(currentPosition, steps)).toBe(expected);
    },
  );

  it("tidak menerapkan tangga yang hanya dilewati", () => {
    // Melewati kotak 2, tetapi mendarat di kotak 4.
    expect(getNextPosition(1, 3)).toBe(4);
  });

  it("dapat mencapai kotak 100", () => {
    expect(getNextPosition(94, 6)).toBe(100);
  });

  it.each([
    [98, 4, 98],
    [98, 5, 97],
    [98, 6, 96],
    [97, 6, 97],
  ])("memantul dari 100 saat bergerak dari %i sejauh %i langkah dan berhenti di %i", (start, steps, expected) => {
    expect(getNextPosition(start, steps)).toBe(expected);
  });

  it("turun ke 80 jika pantulan berakhir di kepala ular pada petak 99", () => {
    expect(getNextPosition(98, 3)).toBe(80);
  });

  it("tetap di kotak 100 setelah permainan selesai", () => {
    expect(getNextPosition(100, 1)).toBe(100);
  });

  it.each([0, 7, -1, 1.5, NaN, Infinity, "", "3", null, undefined])(
    "menolak langkah tidak valid: %s",
    (steps) => {
      expect(() => getNextPosition(10, steps)).toThrow(RangeError);
    },
  );

  it.each([0, 101, -1, 1.5, NaN, "10", null, undefined])(
    "menolak posisi tidak valid: %s",
    (position) => {
      expect(() => getNextPosition(position, 1)).toThrow(RangeError);
    },
  );
});

describe("getPositionLabel", () => {
  it.each([
    [1, "1"],
    [11, "11"],
    [3, "foo"],
    [4, "baz"],
    [5, "bar"],
    [7, "jazz"],
    [9, "foohuzz"],
    [12, "foobaz"],
    [15, "foobar"],
    [20, "bazbar"],
    [21, "foojazz"],
    [45, "foobarhuzz"],
    [100, "bazbar"],
  ])("mengubah posisi %i menjadi %s", (position, expected) => {
    expect(getPositionLabel(position)).toBe(expected);
  });

  it("menghasilkan label dari posisi akhir setelah naik tangga", () => {
    const finalPosition = getNextPosition(6, 1);

    expect(finalPosition).toBe(14);
    expect(getPositionLabel(finalPosition)).toBe("jazz");
  });
});
