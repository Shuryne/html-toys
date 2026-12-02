Create a tangram puzzle game. Draw the seven classic tangram tans precisely in SVG, all dissected from the same square: two large triangles, one medium triangle, two small triangles, one square, and one parallelogram. Players drag the pieces to fill each level's target silhouette. Seven pieces can build an entire menagerie, and the reward for solving a puzzle is watching the animal you made come alive.

## Visual style

Keep the look bright and playful, like a mid-century modern children's picture book. Use a warm white background (#F7F3E8) with a subtle paper grain. Paint the pieces in flat colors: vermilion (#E4572E), turquoise (#17BEBB), sunny yellow (#FFC914), leaf green (#76B041), and three shades of aubergine charcoal (#5A5257, #8C8287, and #2E282A). Use the darkest shade for one of the small triangles, as well as for the silhouettes and text. When a piece is picked up, cast a short, soft shadow beneath it.

## Layout and levels

Place the target silhouette on a central puzzle mat, filled with 18% aubergine charcoal and bordered by a faint dotted outline. Scatter the seven pieces loosely around or below the silhouette. On phones, gather them into a tray beneath the mat and scale them to fit the screen width. Put a vertical level selector on the left, showing a small silhouette and name for each puzzle.

Set the lowercase English title “tangram menagerie” across the top in a sturdy, friendly geometric typeface—such as bold Futura, Century Gothic, or Trebuchet MS—with tiny triangles tucked into the counters of the letters.

Include at least eight levels: swan, cat, rabbit, fish, dancer, sailboat, house, and bird. Define the exact placement of all seven tans on the classic tangram unit grid for every level, and generate the genuinely solvable target silhouette from their union.

Judge completion by the area the pieces actually cover. Compare the covered region against the target silhouette using raster sampling or polygon geometry with tolerance, so swapping congruent pieces or finding an alternate valid dissection still wins. Allow the parallelogram to flip between its two mirror orientations.

## Controls

- Use Pointer Events with pointer capture for dragging. Scale a lifted piece up to 1.04× and deepen its shadow.
- Rotate in 45° increments. Players can rotate by clicking or tapping the rotation handle on a selected piece, scrolling the mouse wheel while dragging, pressing R, or twisting with two fingers. Press F or use a flip handle to mirror the parallelogram.
- Snap automatically when a piece's vertices or edges come within a few pixels of a valid silhouette alignment or another piece's vertices. Spring briskly into place with a brief squash-and-stretch settles, as if it clicked into position.
- Cycle between pieces with Tab, move them with arrow keys, rotate with R, and flip with F.
- Clicking “提示” (Hint) draws the outline of one unplaced piece in its correct position with a gradually sketched dotted line that stays visible for two seconds.
- Clicking “重新开始” (Restart) scatters the seven pieces outward as if lightly tossed.

## Completion animations

When the target silhouette is completely covered, briefly illuminate the seams between the pieces. Then bring the assembled figure to life while keeping all seven individual tans clearly recognizable:

- The swan glides across the mat as its neck pieces gently bob and ripples spread beneath it.
- The cat flicks its triangular tail and blinks its drawn eyes.
- The rabbit hops up with its ears jiggling.
- The fish swims past with a wagging tail, releasing a trail of bubbles.
- The sailboat rocks gently on drawn waves.
- The dancer sways side to side, waving both arms as musical notes float upward.
- The house pops its roof open like a lid, lights up its windows, and puffs a little cloud of smoke from the chimney.
- The bird flaps across the mat, leaving speed lines behind it.

Display a handwritten-style completion line such as “七块拼出一只天鹅 · 1 分 12 秒” and stamp the matching icon into an eight-slot progress strip. Clicking “下一关” (Next level) slides the pieces away with staggered spring motion and transitions to the next silhouette.

## Opening and details

On launch, assemble the seven pieces into their original square in the center. After a half-second pause, pop all seven apart at once and sketch the first level's silhouette stroke by stroke, so the first three seconds show how a tangram comes apart.

Show the move counter and timer in small monospaced numerals. Gently wiggle unselected level thumbnails on hover. Give the pieces a subtle directional paper grain so their orientation remains visible as they rotate.

Include a sound toggle that defaults to off. Play a soft wooden clack on snap and a short pentatonic melody on completion.

When the system prefers reduced motion, show the scattered pieces and target silhouette directly, and indicate completion with a brief color flash and text message.
