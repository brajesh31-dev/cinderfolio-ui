# Choreography: input, stepped frames, and settle

Each original module owns its drawing and frame scheduling. A consumer reads the public value or native event, not an intermediate Canvas pose. Stepped frames are intentional: they give the impression of changing cels without introducing idle work.

| Instrument | Input and visual progression | Reduced-motion contract |
| --- | --- | --- |
| Lantern Exposure | Move the range; cast light and backlit paper respond around fixed brass geometry | Same native value and a single final pose |
| Ink Shutter | Toggle; latch releases, paired leaves move, and closing reseats after they meet | Final open/closed drawing without decorative travel |
| Cel Sequencer | Select an exposure; film and exposure cut remain distinct against a fixed footbridge | Same selected exposure with no intermediate transport |
| Registration Table | Adjust position; one plate travels over the fixed reference pins and print targets | Same signed value and immediate aligned or offset pose |
| Matte Wipe | Change the percentage; the moving seam separates two color grades of one scene | Same percentage; no seam at either endpoint |

```mermaid
sequenceDiagram
  participant Native as Native control
  participant State as Accepted value
  participant Paint as Canvas routine
  participant Host as Embedding page
  Native->>State: Validate and accept input
  State-->>Host: cinder-change
  alt reduced motion
    State->>Paint: Draw final pose
  else animated
    State->>Paint: Draw stepped poses
    Paint->>Paint: Settle, stop scheduling
  end
```

Check rapid edits and remounting: the latest requested value wins, and disconnect stops pending work. Do not coordinate a real application by sleeping for the nominal length of the animation. Follow [Architecture](ARCHITECTURE.md) and [Verification](VERIFICATION.md).
