#!/usr/bin/env node
/* Offline unit tests for pen.js + ink.js convenience wrappers (no browser). */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const oval =
  "M20 10 C30 10 40 20 40 30 C40 40 30 50 20 50 C10 50 0 40 0 30 C0 20 10 10 20 10 Z";

function load() {
  const sandbox = {
    console,
    performance: { now: () => 0 },
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: (cb) => {
      // Resolve immediately at end of stroke for deterministic tests.
      setImmediate(() => cb(2000));
      return 1;
    },
    cancelAnimationFrame() {},
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const file of ["pen.js", "ink.js"]) {
    const code = fs.readFileSync(path.join(root, "src/freehand/web", file), "utf8");
    vm.runInContext(code, sandbox, { filename: file });
  }
  return sandbox.window;
}

function fakePath(d) {
  let value = d;
  return {
    getAttribute(name) {
      return name === "d" ? value : null;
    },
    setAttribute(name, next) {
      if (name === "d") value = next;
    },
  };
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || "assertion failed");
}

const w = load();
assert(typeof w.freehandPen === "function", "freehandPen missing");
assert(typeof w.freehandInk === "object", "freehandInk missing");
assert(typeof w.freehandInk.stroke === "function", "stroke wrapper missing");
assert(typeof w.freehandInk.animate === "function", "animate wrapper missing");
assert(typeof w.freehandInk.writeLayered === "function", "writeLayered missing");

const p = fakePath(oval);
const stroke = w.freehandInk.stroke(p);
assert(stroke.length > 0, "stroke length should be positive");
assert(stroke.at(0) === "", "at(0) should be empty");
assert(stroke.at(1) === oval, "at(1) should be the whole outline");
const mid = stroke.seek(0.4);
assert(typeof mid === "string" && mid.length > 0, "seek(0.4) should write path data");
assert(p.getAttribute("d") === mid, "seek should update the path element");
stroke.reset();
assert(p.getAttribute("d") === oval, "reset restores the outline");

const a = fakePath(oval);
const b = fakePath(oval);
const layered = w.freehandInk.writeLayered([a, b], 0.25);
assert(a.getAttribute("d") === layered && b.getAttribute("d") === layered, "layered paths match");

console.log("test_ink_api.js: ok");
