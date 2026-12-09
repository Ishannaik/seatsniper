import { expect, test } from "bun:test";
import { collectFormats, type Show } from "./movie-model.ts";

function showWith(attributes: string, sessionId: string): Show {
  return {
    sessionId,
    availStatus: "1",
    showDateCode: "20260730",
    showTime: "19:30",
    attributes,
    epoch: 1785421800,
    venueCode: "PVRM",
    venueName: "PVR: Phoenix Palladium",
  };
}

test("collectFormats returns an empty list for no shows", () => {
  expect(collectFormats([])).toEqual([]);
});

test("collectFormats collapses duplicate attributes into one entry", () => {
  const shows = [showWith("IMAX", "a"), showWith("IMAX", "b"), showWith("IMAX", "c")];
  expect(collectFormats(shows)).toEqual(["IMAX"]);
});

test("collectFormats skips shows with an empty attributes string", () => {
  const shows = [showWith("", "a"), showWith("4DX", "b"), showWith("", "c")];
  expect(collectFormats(shows)).toEqual(["4DX"]);
  expect(collectFormats([showWith("", "a")])).toEqual([]);
});

test("collectFormats keeps first-seen order", () => {
  const shows = [
    showWith("IMAX", "a"),
    showWith("4DX", "b"),
    showWith("IMAX", "c"),
    showWith("PXL", "d"),
    showWith("4DX", "e"),
  ];
  expect(collectFormats(shows)).toEqual(["IMAX", "4DX", "PXL"]);
});
