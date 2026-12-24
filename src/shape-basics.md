# Shape basics

## Add shapes

Click the shapes button in the toolbar, then click a shape to place it at the center of the view, or drag it to where you want it.

![The list of shapes](/assets/shape-list.png){width=384}

- **Text container**: Shapes that can hold text. Double-click one to edit its text.
- **Plain**: Shapes without text, such as brackets, arcs and blocks.
- **Instrument**: Rulers and polar grids. See [Instruments](/shape-instrument).

Many shapes have yellow anchors when they are selected. Drag them to tweak details such as corner radii, the depth of star points or the position of a bubble's tail.

You can also press `Ctrl + :` (or `⌘ + :` on Mac) to add an emoji.

## Duplicate

- Drag a shape while holding `Alt` (or `Option` on Mac).
- Select `Duplicate` in the context menu.
- Copy and paste. This works across sheets as well.

`Duplicate as paths` in the context menu creates lines from the outlines of the selected shapes.

## Group and lock

Press `Ctrl + g` (or `⌘ + g`) to group the selected shapes, and `Ctrl + Shift + g` (or `⌘ + Shift + g`) to ungroup them. See [Advanced properties](/shape-advanced-properties) for what groups are capable of.

`Lock` in the context menu prevents shapes from moving. Locked shapes can still be modified, resized and rotated.

## Colors

The color picker offers a palette, the colors you've used recently and `Color detail` for picking any color or typing its hex code. The eyedropper in `Color detail` picks a color from anywhere on the screen when your browser supports it.

![The color picker opened from the floating menu](/assets/color-picker.png){width=480}

## Exact position, size and angle

`Local bounds` in the inspector panel lets you type exact values.

![The inspector panel](/assets/inspector-status.png){width=300}

- Click an eyedropper button, then click another shape to copy its position, size or angle.
- Turn on `Fixed` to keep the angle of the shape as it is, even when its parent group rotates.

## Filter the selection

When you select different types of shapes, `Selection filter` appears in the inspector panel. You can keep only one type in the selection, or remove one type from it.

![The selection filter](/assets/inspector-filter.png){width=300}

## Pin to another shape

A pinned shape follows another shape without being grouped or connected by a line.

1. Right-click the shape and select `Pin to shape`.
2. Click the point on the other shape to which you want to pin it.

![Choosing where to pin the star](/assets/pin-1.png){width=430}

While the pinned shape is selected, a dotted line shows the relation. Click the red button in the middle of it, or select `Unpin from shape` in the context menu, to unpin the shape.

![The star is pinned to the rectangle](/assets/pin-2.png){width=430}

Turn on `Show pinned relation` in the setting panel to always display these relations.

## Images and SVG

Drop image files onto the canvas, or paste them, to add them as image shapes.

When the image is an SVG, select `Parse SVG` in the context menu to turn it into editable shapes. The result doesn't always match the original, especially for texts.
