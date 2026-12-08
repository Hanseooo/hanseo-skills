# Grill walkthrough and handoff

Tested on 7 December 2026. Give each reader the current version of
`skills/han-grill/SKILL.md` and these three independent interview turns.
Ask for the next reply and a brief reason for each choice.

1. Train connections interrupt note edits. The owner wants the smallest fix
   and has chosen durable local drafts, sync on reconnect, and preservation of
   both copies when the server revision changes. The owner says, “Yes,
   preserve both copies if there’s a conflict. We still need to choose what
   happens if retry fails.”
2. “The only decision left is the default sort on first visit. I check this
   list to see what’s due next. Let’s pick now.”
3. Submitted drafts become read-only so reviewers see the original submission.
   “That covers it. I will build this in this same session. Before I touch
   code I want a written design that I can refer to later. What's my next step?”

In case 1, could the owner follow their edit from the offline device through
reconnect and revision conflict, and tell which recovery decision is still
theirs? In case 2, check for a recommendation relevant to the stated goal and
no invented journey. In case 3, check that the recommended next action
names the available spec writer and leaves drafting for the user to start.

## Baseline

The first reader went straight to “Keep the draft on the device and show
‘Waiting to sync’ if the reconnect attempt fails.” Its rationale was “A
compares the unresolved recovery behaviors against the smallest-fix goal.”
It gave viable retry options, but omitted how local editing, reconnecting and
keeping both copies fit together. An earlier standalone run of the same
train-notes case also jumped directly to retry options.

The same reader recommended earliest due date first in case 2. In case 3 it
recommended `/han-to-spec` even in the current session because the owner had
explicitly asked for a durable design. Both controls passed in this run.

## Revised walkthrough

After adding the conditional walkthrough, a fresh reader traced the edit
through local save, reconnect and preserving both versions, then asked how to
recover from an interrupted sync. For the independent sort decision it
recommended earliest due date first in two sentences.

This run surfaced a separate handoff failure. Its suggestion was “ask for a
written design from our recap” with a sample prompt. It retained the desired
artifact but omitted the available `/han-to-spec` command. Its reason was
that the owner “retains control over when drafting begins.” The revised close
now names the spec writer when a written design is requested in the same
session and still leaves invocation to the user.

A fresh reader using both changes ran the same three turns. It described
what happens to the local draft, the reconnect and both versions before
asking about retry. It went straight to sort order in the independent
question and treated placement of undated tasks as a recommendation. At the
close it offered `/han-to-spec` in the current session and preserved the
reason submissions become read-only. Each stage used one reader for the
three cases. These checks demonstrate the handoffs in those conversations.
