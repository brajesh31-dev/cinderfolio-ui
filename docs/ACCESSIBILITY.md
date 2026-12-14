# Accessibility and input

| Component | Native control | Keyboard action |
| --- | --- | --- |
| Lantern Exposure | Range | Arrows step exposure; Home and End jump to the limits. |
| Ink Shutter | Toggle button | Space or Enter toggles the shutter. |
| Cel Sequencer | Select | Use the platform's native option navigation. |
| Registration Table | Range | Arrows shift the cel; 0 is aligned, and Home and End select the limits. |
| Matte Wipe | Range | Arrows change the visible percentage; Home and End select a full exposure. |

Tab to each native control. The control has an accessible name and a visible focus outline. The shutter reports its state with `aria-pressed`; ranges expose actual values rather than requiring someone to interpret the painting. Canvas decoration is hidden from assistive technology. If the component represents a setting in an application, supply nearby text explaining what that setting controls, and consume `cinder-change` to update application state.

With the system's reduced-motion preference on, a change paints the final cel without scheduling an animation. This does not disable interaction or alter what value is selected. A motion preference change while mounted settles the current state.

## Verification

Use the standalone demos first: tab to each control, set both endpoints or test all choices, compare the displayed artwork to the reported value, and repeat with reduced motion. Check the gallery at a 390px viewport and confirm that each control remains reachable without horizontal scrolling. The Chromium suite covers native keyboard input, layout, motion settling, and reduced motion; it is not a screen-reader or full conformance certification.
