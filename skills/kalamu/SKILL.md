---
name: kalamu
description: Manage Kalamu tasks, deferred work and human-led discussions. Load when using the outline or asked to track work.
license: MIT
metadata:
  author: kalamu
---

# Kalamu

Run `kalamu` from the project, or `npx kalamu` if unavailable. Let the CLI resolve the store
and coordinate writes. Never edit JSONL by hand.

- The default local store commits only `.kalamu/project.json`. Its ID selects the outline
  under `~/.kalamu/projects/<id>/` by default. A fresh clone has no copy of another machine's tasks.
- A repo store tracks `.kalamu/outline.jsonl`. Linked worktrees share the main checkout's store.
- Use `kalamu init` only when asked to set up tracking. Never infer that a missing local
  outline means the project needs initialising or migrating.

## Working a task

1. Use `kalamu next --format json` for the task, ancestors and descendants. Exit 2 means
   no available task. For a specific node use `kalamu show <id> --children`.
2. Work only on tasks available to agents. Leave human assignments alone, including subtasks.
   Claim with `kalamu start <id>` before working. Check `kalamu list --started` before
   reclaiming a confirmed abandoned claim.
3. Finish with `kalamu done <id>` and `kalamu validate`. If stopping early, release with
   `kalamu end <id>`. Use `kalamu block <id> --by <blockerId>` for real dependencies.
4. In user-facing messages paste the named Markdown link from the CLI's `Link:` line
   or run `kalamu link <id>`. If unavailable give the title with the ID.

## Recording work

Create tasks only for deliberately deferred work, future human actions or explicit tracking
requests. Keep live plans, findings and summaries in chat. Use `kalamu search <term>` or
walk `kalamu ls` then `kalamu ls <id>` to choose the right parent. Reserve top-level entries
for new areas. Keep the first line short, preserve inline tags and reference existing documents
by repo-relative path with an optional heading anchor.

```sh
kalamu add --kind task --parent <id> --text "<follow-up>"
kalamu add --kind task --parent <id> --assign human --text "<human action>"
```

## Discussions

Only create discussions when an explicitly invoked workflow calls for them. For a human-led
discussion, claim with `kalamu start <id>`, discuss without writing code, record the agreed
outcome as child bullets with `kalamu add --parent <id> --text "<outcome>"`, then mark it done.
Use `kalamu next --discussion` to find pending discussions.
