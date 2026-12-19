import { describe, expect, test } from "bun:test"
import { match } from "./wildcard"

describe("Wildcard Matching", () => {
  test("** matches any path", () => {
    expect(match("file", "**")).toBe(true)
    expect(match("dir/file", "**")).toBe(true)
  })

  test("* preserves existing behavior", () => {
    expect(match("file", "*")).toBe(true)
    expect(match("dir/file", "*")).toBe(true)
  })

  test("**/ matches root-level and nested paths", () => {
    expect(match("opencode/opencode.jsonc", "**/.opencode/opencode.jsonc")).toBe(false)
    expect(match(".opencode/other.jsonc", "**/.opencode/opencode.jsonc")).toBe(false)
    expect(match(".opencode/opencode.jsonc", "**/.opencode/opencode.jsonc")).toBe(true)
    expect(match("dir/.opencode/opencode.jsonc", "**/.opencode/opencode.jsonc")).toBe(true)
  })

  test("a/**/b matches zero or more intermediate directories", () => {
    expect(match("a/b", "a/**/b")).toBe(true)
    expect(match("a/x/b", "a/**/b")).toBe(true)
    expect(match("a/x/y/b", "a/**/b")).toBe(true)
  })

  test("Windows backslash normalization", () => {
    expect(match("C:\\dir\\file", "C:\\**\\file")).toBe(true)
  })
})
