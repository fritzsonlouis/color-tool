const test = require("node:test");
const assert = require("node:assert/strict");
const {normalize, adjust, contrast} = require("./colors.js");

test("normalizes shorthand and pasted values", () => {
  assert.equal(normalize(" #09f "), "#0099FF");
  assert.equal(normalize("abc123"), "#ABC123");
});

test("rejects malformed values", () => {
  for (const bad of ["", "ggg", "#abcd", "0#00", "##fff", "12345678"]) {
    assert.equal(normalize(bad), null);
    assert.throws(() => adjust(bad, 1), TypeError);
  }
  for (const p of [101, -101, NaN, Infinity]) assert.throws(() => adjust("fff", p), RangeError);
});

test("offsets are symmetric and channels clamp at both ends", () => {
  assert.equal(adjust("#336699", 20), "#6699CC");
  assert.equal(adjust("#336699", -20), "#003366");
  assert.equal(adjust("#336699", 0), "#336699");
  assert.equal(adjust("#336699", 100), "#FFFFFF");
  assert.equal(adjust("#336699", -100), "#000000");
  assert.equal(adjust(adjust("#888", 10), -10), "#888888");
});

test("checks contrast before rounding", () => {
  assert.equal(contrast("#fff", "#000").ratio, 21);
  assert.equal(contrast("#123", "#123").ratio, 1);
  assert.equal(contrast("#777", "#fff").passes, false);
  assert.equal(contrast("#767676", "#fff").passes, true);
  assert.equal(contrast("#336699", "#fff").passes, true);
  assert.equal(contrast("#6699cc", "#fff").passes, false);
});
