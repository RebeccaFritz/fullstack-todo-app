# Treat tags as duplicates when they match ignoring case and leading/trailing spaces

* Status: accepted
* Date: 2026-10-15

Technical Story: Tags migration (`004`), `tags` table unique index

## Context and Problem Statement

Users can create their own tags (e.g. "work", "school") and apply them to tasks. The database needs a rule for when two tags count as the same tag, so that it can reject duplicates. Which differences between two tag names should be ignored when deciding whether they are the same?

## Decision Drivers

* Different people have different naming preferences, so tags should keep the capitalization, spaces, and punctuation the user typed
* Near-duplicate tags ("Work", "work", " work ") should be prevented, because they split one idea across several tags
* Tags that are genuinely different names should not be blocked as duplicates (e.g. "C", "C++", and "C#")
* The rule should be enforced by the database, so it holds no matter which client writes the data
* The rule should be simple enough to explain, and to keep consistent everywhere it is written

## Considered Options

* Case-insensitive only
* Case-insensitive, ignoring leading and trailing spaces
* Case-insensitive, ignoring all spaces and all punctuation

## Decision Outcome

Chosen option: "Case-insensitive, ignoring leading and trailing spaces", because it prevents the near-duplicates users are most likely to create by accident (capitalization and stray spaces) while keeping every tag that is a deliberately different name, and it is a single, simple expression in the unique index.

The stored label is left exactly as typed; only the uniqueness check ignores case and outer spaces.

```sql
CREATE UNIQUE INDEX idx_tag
ON tags (TRIM(BOTH FROM LOWER(label)));
```

### Positive Consequences

* "Work", "work", and " work " are one tag
* "C", "C++", and "C#" stay distinct tags
* Users keep the capitalization and punctuation they prefer in how a tag is displayed
* The rule is easy to state: same name, ignoring capitalization and outer spaces

### Negative Consequences

* Near-duplicates that differ in punctuation or inner spaces are still allowed ("work stuff" vs "workstuff", "work" vs "work.")
* `TRIM` removes only spaces by default, not tabs or newlines, so tags that differ only by those are still treated as different
* The API should trim labels before saving, so stored labels are clean and not just compared cleanly
* Creating a duplicate raises a unique violation (Postgres error `23505`), which the API needs to turn into a clear client error instead of a generic 500

## Pros and Cons of the Options

### Case-insensitive only

`'Work'`, `'work'` are the same tag.

* Good, because it is the simplest rule
* Good, because it keeps all distinct names distinct
* Bad, because `' work'` and `'work'` are different tags, even though the difference is invisible in the UI

### Case-insensitive, ignoring leading and trailing spaces

`'Work'`, `'work'`, `' work'`, `'work '` are the same tag.

* Good, because it catches the accidental differences users cannot see
* Good, because it still allows tags that differ in meaningful characters
* Bad, because inner-space and punctuation variants ("work stuff", "work.stuff") remain distinct

### Case-insensitive, ignoring all spaces and all punctuation

`'work stuff'`, `'workstuff'`, `'work.stuff'`, `'.work'` are the same tag.

* Good, because it blocks the widest range of near-duplicates
* Bad, because it blocks legitimately different tags: "C", "C++", and "C#" all normalize to `c`
* Bad, because a tag made only of punctuation (`'...'`, `'!!'`) normalizes to an empty string, so such tags collide with each other
* Bad, because the normalization is more complex, and has to be kept identical in the index and in the blank-tag check

## Links

* Implemented in migration `004` (`tags` and `task_tag_junction`)