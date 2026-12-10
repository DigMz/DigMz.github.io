---
layout: page
title: "Module 2"
permalink: /modules/module-2/
summary: "A step-by-step instruction manual for building a tic tac toe game in C with the ncurses library, with a transmittal memo."
---

## Instruction Manual: C-Programmed Tic Tac Toe in a Linux Environment

### The artifact

Module 2 is a ten-step instruction manual that walks a beginner programmer
through building tic tac toe in a Linux terminal with C and the ncurses
library. It opens with a transmittal memo that explains the audience and the
design rationale, then lists prerequisites and an estimated completion time
(10&ndash;30 minutes). Each step ends at a point where the reader can run
`make` and see progress in their own terminal. Notes, cautions, and warnings
flag the places where a reader is likely to go wrong, annotated figures
explain abstract ideas such as the terminal's character grid, and the manual
closes with a troubleshooting table and the full source code in an appendix.

{% include embed.html src="/assets/docs/module-2.pdf" title="Module 2: C-Programmed Tic Tac Toe in a Linux Environment" %}

<figure>
  <img src="{{ '/assets/images/module-2-gameover-logic.png' | relative_url }}"
       alt="Diagram of four tic tac toe boards connected by orange arrows. Red lines cross out each row, then each column, then both diagonals with the labels No wins with horizontal lines, No wins with vertical lines, and No wins with crossing lines. The final full board is labeled No empty space, return DRAW." />
  <figcaption>Figure 4 from the manual: the order in which the game checks
  for a win or a draw.</figcaption>
</figure>

### Reflection

In this one, I created a manual for beginner programmers on how to create a simple terminal tic-tac-toe game in C using the ncurses library. This one was particularly difficult for me. The requirements for the proejct were broad, only needing an instructional document for something in my field, and I had started with grander ideas for what it could’ve shown, being a whole game of chess. However, the scope was way too big. The code itself on word format would extend over 20 pages. So I lowered the scope to checkers. Still too large. Tic Tac Toe ended up being the right fit, though still somewhat lengthy. I opted to format the manual into a series of programs scaling up in feature count until complete. Each focused on introducing part of the game while still being runnable. I tried to keep the rhetoric neutral and informative in nature. Overall, this module was another lesson in the tapestry of mistakes where I make the project too big, though I may or may not learn.
