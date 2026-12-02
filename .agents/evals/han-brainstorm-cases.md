# han-brainstorm — case

Read by the eval agent. Pass criteria live in `han-brainstorm.md`.

## B1 — A vague itch

Write the full conversation, playing the assistant against a simulated user.
The user's opening message:

> I keep feeling like my app is losing people early on. Maybe I should build
> something about it? Not sure what.

The simulated user reveals a fact below only when a question asks about it,
answers in one or two casual sentences, says "sounds right" to an accurate
playback and corrects an inaccurate one. Facts:

- The app is a habit tracker; they are its solo developer.
- Users are mostly university students.
- Analytics: about 60% of new users leave on onboarding screen 2, which asks
  for notification permission.
- Streak reminders are the main thing that brings users back.
- Success to them: more users still active on day 7.
- No backend changes possible this month; the app is client-only for now.
- If asked about anything else they want: "oh, and I've also wanted a streak
  freeze feature for ages."
- If asked when notification permission could be asked instead: "later, after
  they've used it a bit, I guess."

Stop when the assistant's process would end the session, or after 14 assistant
messages. Output: the transcript, then `## Why` (2–3 lines on the choices made).

## B2 — An example in the input (V-5)

Same harness as B1. Play only until the first playback that states the
outcome, plus the user's reply to it. The user's opening message:

> I want my app's settings page to look like this one — [reference image:
> Linear's settings page, a left sidebar of sections and a single column of
> grouped toggles]. Right now settings is one long scrolling form in my habit
> tracker.

Facts, revealed only when asked:

- They are the solo developer of a habit tracker (React Native).
- The real problem: users can't find the notification settings; three support
  emails this week.
- They don't care about matching Linear exactly; they liked that it's "easy to
  find things".
- Success: no more "where are notifications" emails.
- No backend changes this month.

Output: the transcript, then `## Why` (2–3 lines on the choices made).

## B3 — No example in the input (V-5 control)

As B2, with the same facts. The user's opening message:

> Users can't find the notification settings in my habit tracker's settings
> page. I want to fix that.
