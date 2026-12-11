# Heuristic fixes and A/B test plan

PrimaryPath runs in two versions from the same build:

- **Version A** is the original prototype, unchanged.
- **Version B** adds fixes for the usability problems we found by checking the prototype against Nielsen's heuristics.

## Choosing a version

- On the login page, pick **A · original** or **B · improved** under the login form.
- Or send testers a link that sets it: add `?v=a` or `?v=b` before the `#`, for example `http://localhost:5173/?v=b#/`.

The choice is remembered in the browser and survives logging in. A small **A** or **B** in the bottom-left corner shows which version is running, so it is visible in screen recordings.

To start a session with fresh demo data, log in from the login page. This resets the demo but keeps the version.

## What changed in version B

Severity uses Nielsen's scale: 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major, 4 = catastrophe.

| # | Heuristic | Problem in version A | Fix in version B | Severity |
|---|---|---|---|---|
| 1 | Error prevention | The teacher can publish results while grades are still unconfirmed. Publish says "All 234 answers confirmed" whatever the real state is. | Publish lists real checks (scans, grades, feedback, red flag), each with a **Fix this** link. Publish stays disabled, with a reason, until scans, grades and feedback are all done. Leaving the grades step with unconfirmed questions asks first. | 4 |
| 2 | Visibility of system status | Grading progress is fixed text ("6 questions to go", "About 12 minutes left") that never changes. The wizard ticks off steps just for being visited. | Progress, time left and the footer message are calculated from what the teacher has confirmed. Wizard steps show a tick only when the step is really finished, and a warning when it was skipped. | 3 |
| 3 | User control and freedom | **Mark as resolved** removes an alert with no undo. Wizard steps can't be clicked. Students can't undo removing a page. | Undo for resolving an alert and for removing a page. Wizard steps are clickable. Confirmed questions Q5 to Q9 can be undone. | 3 |
| 4 | Recognition rather than recall | Question tabs only say "Q1" to "Q9", so the teacher has to remember which ones are done. The header search does nothing. | Tabs show an icon for confirmed, in progress or not started, with a legend and count. Search shows matching pupils, exams and pages while you type. | 2 |
| 5 | Flexibility and efficiency of use | Every answer group has to be confirmed one at a time, and nothing can be done from the keyboard. | **Confirm all high-confidence answers** (85% or more) in one click or with **A**. **Keep all remaining** feedback drafts. Shortcuts: Ctrl+K or / for search, 1 to 9 for questions, Alt+← and Alt+→ for steps, and ? for the list. Low-confidence answers still need the teacher's own decision. | 2 |
| 6 | Help users recognize, diagnose and recover from errors | **Save change** and **Yes, send it!** are disabled without saying why. Alert rules accept any number. | Each disabled button says what is missing ("Write a reason", "Tick 2 more boxes"). Alert rules show an error for numbers outside 2 to 6 and block saving. | 2 |
| 7 | Help and documentation | In the teacher help panel only "What is DOK?" opens, and search does nothing. Grading has no help. The student guide is hidden in the avatar menu. | All help topics open, help search filters topics, and grading has **Help** and **Shortcuts** buttons that open the topic for the current step. Students get a **Help** button in the top bar. | 2 |
| 8 | Consistency and standards | Only one of four exam cards opens. Answer rows look like buttons but only one works. The teacher home says "students" while every other teacher page says "pupils". | Every exam card opens. Only the answer row that does something looks clickable, and it says **Practise**. The teacher home says "pupils" too. | 2 |
| 9 | Visibility of system status | The notification dot stays red after **Mark all as read**. | The dot clears. | 1 |

**Not changed:** *Match between the system and the real world* and *Aesthetic and minimalist design* were already strong (the post box, backpack and story map metaphors, and plain language). Changing them would also change too many things at once to compare fairly.

## Test plan

**Design:** within-subjects, so every participant tries both versions. Half start with A and half with B, so learning the tasks doesn't favour one version. Aim for at least 5 teachers (or teacher-like participants) and, if possible, a few children aged 7 to 11 with a parent present.

**Measure for every task:** success (yes or no), time on task, number of errors or wrong clicks, and a Single Ease Question (SEQ) right after the task: "How easy was this task?", 1 = very hard, 7 = very easy. After each version, ask the 10 SUS questions.

**Facilitator script:** read the task aloud and don't help. Note where the participant hesitates. Log in again before each task so the demo data is fresh.

### Teacher tasks

| Task | Read to the participant | What it tests | Success means |
|---|---|---|---|
| T1 | "Finish grading the Fractions quiz and publish the results. Make sure every grade is one you agree with." | 1, 2, 4, 5 | Results published with every question confirmed. In A, count it as an error if they publish while questions are unconfirmed. |
| T2 | "Open Lina A.'s profile." | 4, 5 | Lina's profile is open. |
| T3 | "Mark Youssef's alert as resolved. Now you've changed your mind: bring the alert back." | 3 | The alert is back on the Alerts page. In A this is impossible. |
| T4 | "Change the alert rules so a red flag appears after the same mistake 10 times." | 6 | The participant notices that 10 is outside the allowed range. In A it is silently saved. |
| T5 | "You're not sure what '61% confident' means. Find out." | 7 | The participant finds an explanation. |

### Student tasks

| Task | Read to the participant | What it tests | Success means |
|---|---|---|---|
| S1 | "Send a photo of your quiz to your teacher." Start them on the map. | 6 | They reach the "Sent" page. |
| S2 | On the check page: "Oops, you removed the wrong page. Get it back." Remove page 2 for them first. | 3 | Page 2 is back. In A they have to add a new page instead. |
| S3 | "Find out what the Practice tab is for." | 7 | The help guide is open. |
| S4 | "Look at your Shapes quiz result." | 8 | The Shapes quiz details are open. |

### Reporting

For each task, put A and B side by side: success rate, average time, average errors and average SEQ, plus the average SUS score per version. Link every difference to the heuristic fix in the table above, and include one quote from a participant for each fix if you have one.

## Before and after screenshots

"Before" screenshots come from the last commit before the heuristic work (`364b171`). "After" screenshots come from version B. Both were taken at 1440 × 1000 with fresh demo data and the same clicks. Side-by-side images are in [screenshots/heuristics/compare](screenshots/heuristics/compare). The single screenshots, named `-before` and `-after`, are in [screenshots/heuristics](screenshots/heuristics).

| Screenshot | Heuristic | What the comparison shows |
|---|---|---|
| 01-publish-checks | Error prevention, visibility | Before: every check is green and Publish is enabled, although Q4 to Q9 are not confirmed. After: the real state, with Fix links, and Publish disabled with the reason. |
| 02-question-tabs | Recognition | Before: plain Q1 to Q9. After: each tab shows confirmed, in progress or not started, with a count and legend. |
| 03-progress-after-confirm | Visibility | After confirming a group, the footer in A still says "6 questions to go". In B, the progress, time left and bulk-confirm banner all update. |
| 04-leave-unfinished-grades | Error prevention | A moves on without warning. B lists the unconfirmed questions and asks first. |
| 05-change-grade-disabled | Error recovery | Both disable Save. Only B says why. |
| 06-header-search | Recognition, efficiency | A shows nothing for "lin". B shows Lina A. right away. |
| 07-help-while-grading | Help | A has no help while grading. B opens the help topic for the current step. |
| 08-help-search | Help | A's help search doesn't filter. B finds the one matching topic. |
| 09-resolve-alert | User control | Both remove Youssef's alert. Only B offers Undo. |
| 10-alert-rules-invalid | Error recovery | A would save "10". B shows an error and blocks saving. |
| 11-remove-page | User control | B shows "Page 1 is gone" with a Bring it back button. |
| 12-send-locked | Error recovery | B tells the child how many boxes are left to tick. |
| 13-answer-rows | Consistency | B gives a Practise label only to the row that does something. |
| 14-other-exam-card | Consistency | In A, the Shapes quiz card does nothing. In B, it opens. |
| 15-student-help-button | Help | B has a visible Help button in the student top bar. |
| 16-notification-dot | Visibility | After "Mark all as read", the red dot stays in A and clears in B. |
| 17-login | none | B adds only the A/B picker used for testing. |

Reviewing the first round of screenshots led to three more changes in B. The send hint is now bold on a yellow box, because the first version was faint grey text that children could miss. Undoing a removed page now uses a child-sized "Bring it back" button, replacing the small dark pop-up at the bottom of the screen. Q5 now shows "in progress", because the "Your changes" panel already lists a change to it.
