# Harness diagram on a phone: research and chosen pattern

Branch: `content/classify-diagram`
Scope: `data-key="harness"` diagram at 390x844 (`@media (max-width: 760px)` only). Desktop at 1440 is unchanged. The same commit adds edge labels to `data-key="plan"` and rebuilds the bounded-answer section of `data-key="classify"`.

## What other tools do on a narrow screen

| Tool or pattern | Narrow-screen behaviour |
| --- | --- |
| Mermaid | Draws the finished SVG once and scales it to the container, so a wide flowchart shrinks its text. Open issues [#1134](https://github.com/mermaid-js/mermaid/issues/1134) and [#5038](https://github.com/mermaid-js/mermaid/issues/5038) track mobile display and the `useMaxWidth` flag; a docs site replaced Mermaid after its 375px captures showed text too small to read ([danielkimdev.com](https://danielkimdev.com/blog/mermaid-to-pele-docs-diagrams/)). |
| Pele | Recomputes the layout for the container width: a left-to-right flowchart turns to run top to bottom below a breakpoint (640px by default) instead of shrinking ([pele.wiki/pages/phone.html](https://pele.wiki/pages/phone.html)). |
| D2 | Emits an SVG with fixed `width`/`height` from its layout, so on a narrow screen it overflows unless the build strips those attributes or scales it ([d2 "fit to screen" PR #725](https://github.com/terrastruct/d2/pull/725); the `@ponchia/ui` D2 guide states the same). |
| Excalidraw, draw.io / diagrams.net | A canvas or zoomable viewer: the drawing keeps its geometry and the reader pans or zooms (draw.io zoom docs; Excalidraw pan and mobile issues [#794](https://github.com/excalidraw/excalidraw/issues/794), [#138](https://github.com/excalidraw/excalidraw/issues/138)). No reflow. |
| CSS tree / flowchart | A nested list with indentation and connector lines. WCAG technique [G224](https://www.w3.org/WAI/WCAG21/Techniques/general/G224) exists because removing indentation at a breakpoint can remove meaning; pure-CSS tree tutorials use the same indent-plus-rail shape. |

## The pattern this deck already uses

Below 760px the deck reflows every diagram to one column: the measured SVG edge layer is hidden (08-diagram-edges.css) and the markup's own arrow glyphs carry the direction (07-responsive.css). That is the Pele principle in CSS: reflow before you shrink, and never scroll sideways. What it lost was the branch structure: the harness diagram read as one flat list, You, Agent, Model, Tools, Files, so the model looked like a step after the agent and the tools/files loop looked like the next two steps.

## Chosen pattern: one column, with rails for the branches

Keep the reflow and restore the structure with indentation and a connector rail, the CSS-tree shape and G224's "indentation carries meaning":

- **Model branch.** The first row becomes `1.5rem minmax(0, 1fr)`: You and Agent system span both columns, the rotated `↔` glyph sits in the 1.5rem rail column, and the Model box occupies the second column, indented to the right under the agent. A 1px `--line-strong` rail runs along the left edge of the Model box on its own pseudo-element. Result: the model reads as a side input hanging off the agent, not a step after it. Measured at 390px: rail at the row's left edge (x=44), Model box 269x64 starting at x=77, same right edge as the Agent box above.
- **Tools and files pair.** The `from-2` row uses the same rails: Tools in the second column on row 1, Files in the second column on row 3, the rotated `↔` glyph in column 1 spanning rows 1 to 4, and a rail down the row's left edge. The pair keeps one right edge and one left indent, with the bidirectional arrow centred between the two boxes, so it reads as a loop rather than two steps.
- **Why not the alternatives.** Scaling the SVG to phone width repeats the Mermaid problem (box text drops below 11px). A scrollable strip keeps the desktop geometry but hides half the graph and needs horizontal panning. Canvas pan/zoom is Excalidraw's answer and does not fit a read-through guide.

## Implementation notes

- Markup change on the harness diagram: one class, `diagram-harness`. Order and glyphs are untouched.
- All rules are inside `@media (max-width: 760px)` in `07-responsive.css`. Above 760px the measured row columns are still `217.2px 25.6px 217.2px 25.6px 217.2px`.
- The rail is a pseudo-element on the box and on the row, not a border on the arrow cell: the `↔` glyph is rotated 90 degrees, and a border on the same element turns sideways with it.
- The edge-label support added to `10-diagram-edges.js` is general: `data-edge-labels="from>to:label text|..."` is parsed tolerantly, a diagram without the attribute gets an empty map, and each label is drawn as SVG text on a `--surface` plate with `--ink-3` words at the midpoint of its path. It is hidden with the rest of the SVG layer below 760px; the plan slide's diagram key carries the same reading in words on a phone.
