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

<div class="todo" markdown="1">
**TODO: Module 2 reflection, 150+ words.** Replace this callout with your own
writing.

From the Module 5 assignment guidelines:

> Showcase the work you created in each of the four modules. You can embed
> your final submissions, flyers you created, or take screenshots of certain
> portions of your assignments and write a 150+ word reflection about each
> module. The reflection should focus on what you did in each module, what
> challenged you, and what rhetorical or design choices were effective. You
> can also use other relevant pictures in each section.
</div>
