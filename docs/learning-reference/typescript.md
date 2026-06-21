# TypeScript

Part of [My Learning Reference Doc](./README.md).

---

## Union Types (string literal unions)

**What it is:** A type that says "this value must be exactly one of these specific strings" — not just `string` in general.

**Example (`packages/shared/src/theme.ts`):**
```typescript
export type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';
```
Now anywhere you write `function foo(p: Priority)`, TypeScript will yell at you at compile time if you pass `"urgnet"` (typo) or `"critical"` (not a valid option) — catching the bug before you even run the code.

**Why it matters:** This mirrors the Postgres `CHECK` constraint we wrote — the database enforces valid priorities at write-time, and TypeScript enforces the *same* set of valid values at compile-time, so the two are always in sync.

**Gotchas:**
- A union type isn't validated at runtime by itself — if data comes from outside TypeScript's view (e.g. an API response), you have to actually check it matches before trusting the type.

**Learn more:** [TypeScript Handbook — Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

---

## Typed Lookup Objects (`Record<K, V>`)

**What it is:** `Record<Priority, PriorityStyle>` describes an object that must have *exactly* one entry for every value in the `Priority` union, each mapped to a `PriorityStyle`.

**Example:**
```typescript
export const priorityColors: Record<Priority, PriorityStyle> = {
  urgent: { background: '#FF2D55', text: '#FFFFFF' },
  high:   { background: '#FF7A00', text: '#FFFFFF' },
  medium: { background: '#FFD23F', text: '#412402' },
  low:    { background: '#00B8D9', text: '#042C53' },
  none:   { background: '#9B8CFF', text: '#FFFFFF' },
};
```
If you add a new priority to the `Priority` type later (say, `'someday'`) but forget to add it here, TypeScript will give you a compile error — it physically can't let you forget.

**Why it matters:** This is a really nice pattern: change the union type once, and TypeScript finds every place you need to update to match.

**Learn more:** [TypeScript Handbook — Record utility type](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

---

## Changelog
- *2026-06-21*: Initial entries — union types, `Record` lookup types. (Split out from combined doc.)
