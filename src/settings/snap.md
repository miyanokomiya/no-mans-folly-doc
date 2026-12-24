# Snap

## General snap

### Guidelines
Snapping guidelines are generated based on the bounding box of each shape within the viewport.

![](/assets/setting-snap-general-guideline.png)

### Interval guidelines
Pairs of shapes within the viewport also generate snapping guidelines to align shapes evenly.

![](/assets/setting-snap-general-interval.png)

### Disable snapping temporarily
Hold `Ctrl` (or `⌘` on Mac) while moving or resizing shapes to disable snapping.

## Primary guideline
When a moving shape snaps to a guideline, press `Tab` to pick it as the primary guideline. From then on, the shape moves only along this guideline, and you can look for another one to snap to without losing the first.

![An ellipse moving along the primary guideline](/assets/snap-primary.png){width=460}

- Press `Tab` again to switch to another guideline the shape is snapping to.
- Press `Shift + Tab` to clear the primary guideline.

## Settings
You can change how general snapping works in the setting panel.

### Ignore line
Lines generate general snapping guidelines as well as shapes when this is turned off.

![](/assets/setting-general-snap-line-off.png)

You can prevent lines from generating them by turning this on.

### Ignore non-overlapping pair
Any pair of shapes generates interval guidelines when this is turned off.

![](/assets/setting-general-snap-pair-off.png)

You can prevent non-overlapping pairs from generating them by turning this on.

![](/assets/setting-general-snap-pair-on.png)

### Ignore a specific shape
Turn on `Ignore as snap target` in the inspector panel of a shape to prevent other shapes from snapping to it. This is useful for background shapes.
