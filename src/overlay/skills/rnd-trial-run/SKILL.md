---
name: rnd-trial-run
description: "Before any long or paid run: take 3-5 real cases through the whole path to the end result, show the raw outputs in the chat with format, model, method, time and cost, project them to the full run, and stop for an explicit yes. Use before every such run, and again when its format, measure, model or method changes."
---

# Trial run

No long or paid run starts before the user has seen real results of a small one and approved the full run by name. When it is not clear whether a run is long or paid, treat it as one.

## Step 1: write what the full run will be

- the question it answers and the decision that waits for it;
- the end result the user needs, and how the measure is tied to it;
- the **output format**, as an example of one real result, not as a description;
- the model or tool with its exact version, the method and the settings;
- the data, the number of cases and the reference answers with their status;
- the expected time and cost, the spending limit and the stop condition.

What is missing is found out or asked now. When the output format was never agreed with the user, say so first.

When the trial itself is paid, or sends the project's data to an outside service, ask before it: name the service, the number of requests, the expected cost and what is sent. Wait for the yes.

## Step 2: choose 3-5 real cases

- Real cases of the full run. None is invented.
- At least one ordinary, one hard, and one of a kind that failed before or is likely to fail.
- Choose them before seeing any output, and write how they were chosen. Do not replace a case after its result is known.
- No case comes from the part of the reference answers that is kept aside.

## Step 3: run the whole path

- Take each case from the real input to the end result the user will use. A trial of one stage in the middle is not a trial.
- Use the same code, model, prompt, format, method and settings as the full run. Anything that differs is written down.
- Measure time and cost for each case and for each stage. Take the cost from what was charged or from the counted units, not from an estimate.
- Save the raw outputs and keep them.
- When a case fails, show the failure. Do not repair it and run it again in silence. After a repair, all cases run again.
- Look at each result yourself against its source before showing it, and write what is wrong with it.

## Step 4: show it in the chat

Show the raw outputs themselves, in the chat, one after another. A link, a summary or a score does not replace them. Show each one as it came out. When one is too long to read there, show its beginning and its end unedited, mark what was cut and how much, and give the link to the whole.

```text
Case <N>: <what it is and why it was chosen>
Input: <raw>
Output: <raw, in the exact format of the full run>
Expected: <reference answer and its status, or "none">
Seen: <what is right and what is wrong>
Time: <measured>   Cost: <measured>
```

Then the numbers:

| | Trial, measured | Full run, projected |
|---|---|---|
| Cases | | |
| Output format | | |
| Model and version | | |
| Method and settings | | |
| Time: per case, slowest case, total | | |
| Cost: per case, most expensive case, total | | |
| Failed or repeated | | |

Show how the projection was made: the average per case times the number of cases, then the same with the most expensive case, then repeats and retries. Add what is paid once. When the full run has larger or different cases, say how that changes it.

Then **what this trial could not show**, item by item: kinds of cases that were not in it, behaviour at full volume, limits of the service, rare failures, how much results vary, whether the measure holds with few cases. 3-5 cases show the path, the format and the cost. They do not prove quality.

## Step 5: stop for an explicit yes

**Stop.** Ask one question that names everything the yes will cover:

```text
Start the full run?
- question: <...>
- output format: <as shown in case N>
- model: <name and version>
- method: <...>
- cases: <number, which>
- spending limit: <money, requests or time>
- stops when: <condition>
```

- A yes is a clear answer to this question. Silence, an answer to another question, praise of the results, approval of the plan or a yes to an earlier version is not a yes.
- When the user changes any item, the yes covers nothing yet: apply the change and see "When something changes".
- When the user approves only a part, only that part runs.
- Do not start the run in the background while waiting.

Write the approval in the user's words with its date and every item above: on the card of the check in `<topic>-checks`, or at the head of `<topic>-log` for a series of experiments. Write the trial itself to an evidence record, with links to the raw outputs.

## Step 6: during the full run

- Start only what was approved.
- Compare the first results with the trial: format, time, cost, failures. When any of them differs, stop the run and show it.
- Count the actual spend in the record as it goes. Reaching the limit stops the run.
- Save results as they come, in a form that lets a stopped run go on without paying twice.
- When the stop condition is met, stop. More of the same needs a new yes.

## When the question is how it looks or feels

There may be no full run behind the question: how should it look, how does it behave in the hands.

1. Write the one question the thing has to answer.
2. Make the smallest throwaway thing that answers it, outside the project's source tree: two or three clearly different variants when the look is in question.
3. Fill it with 3-5 real cases, not invented ones.
4. Let the user see or try it. **Stop: the user answers the question.**
5. Record the answer and what it was seen on. The thing itself is not taken into the product.

## When something changes

| Changed | Needed |
|---|---|
| output format, measure, model, method | a new trial and a new yes |
| prompt or settings that can change the result | a new trial and a new yes |
| the data or the kind of cases | a new trial on cases of the new kind and a new yes |
| only more cases, a higher limit or a later stop | a new yes with a new projection |
| fewer cases or a lower limit | tell the user; go on |

An approval covers one run. It does not pass to the next one.

## Done

- [ ] 3-5 real cases went through the whole path to the end result
- [ ] The raw outputs were shown in the chat in the format of the full run
- [ ] Format, model, method, time and cost are measured and projected
- [ ] What the trial could not show is named
- [ ] The user's yes names the question, format, model, method, spending limit and stop condition, and is in the record
