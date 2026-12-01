# Lab quality standard (v2)

Every lab must meet all of these before it goes live. The shared engine handles the starred items automatically.

## Physics and maths
1. Every formula, unit and constant in `model.js` is checked in `checks.js`: at least one NCERT worked example reproduced to the book's answer, two limiting cases, and one conservation or consistency law.
2. The 3D scene is driven only by `model.js`. Arrow lengths are either to scale or labelled as scaled to their maximum.
3. Values students read (readouts, notes) use SI units and sensible significant figures. g = 9.8 m/s² unless NCERT uses otherwise.
4. "Ideal vs Real" is used only when the real effect is modelled honestly, and the note says what was added and that the textbook neglects it.
5. Anything outside the current (rationalised) NCERT syllabus is labelled as such.

## Teaching
6. One guiding question for the lab; 6 to 8 steps: observe → isolate a variable → predict → measure → special case → real world.
7. Most steps open with a **Predict first** question (3 to 4 options). "What to expect" stays hidden until the student commits.*
8. Each step names its NCERT section. Page numbers only when checked against the current print.
9. The lab ends with a **Quick recap**: key formulas, 4 to 5 points to remember, the common mistakes, and the question types it feeds.*
10. 5 to 6 quiz questions with an explanation each, tagged NCERT-type, Board-style, JEE-style, NEET-style or GUJCET-style. No claimed past-paper year unless checked.

## Experience
11. Works on a 360 px phone in portrait: nothing important hidden behind the card; the camera shot has a portrait override if needed.*
12. Live graph strip wherever a quantity changes with time.*
13. Present mode for projectors (menu or P key): larger type, full screen.*
14. Keyboard: ← → steps, Space play, Q quiz, R recap, P present, Esc close.*
15. Sliders announce their name and value to screen readers; focus is visible; camera drift and shake stop when the device asks for reduced motion.*
16. Low-fps fallback keeps it usable on cheap phones.*

## Packaging (for the later teacher login)
17. No secrets, keys or student data in the client code. Labs are static files listed in `catalog.json`, so a login layer can sit in front of the whole folder later without changing any lab.
