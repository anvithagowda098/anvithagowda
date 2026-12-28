/* Every post on the blog, newest first. To add one, copy a block and change it.
   id     the end of the link, in lowercase with hyphens
   intro  a line or two shown on the front page
   body   the post itself, as HTML */
window.POSTS = [
{
id: "how-this-table-moves",
title: "How this table moves",
date: "26 Dec 2026",
intro: "The pins on this site can only go up or down. This is how that turns into a camera, a bridge or your name.",
body: `<p>Every moving thing on this site is the same material: a table of round pins. Each pin can only do one thing, go up or down. Everything else comes from deciding how high each pin should be, and how it gets there.</p>
<h2>Springs, not timelines</h2><p>No pin is told how to move. It is told where to be, and a spring pulls it there. That is why the shapes overshoot and settle, and why you can interrupt them at any moment without a jump.</p><p>Here is a single row, seen from the side. Move across it, then change the spring.</p>
<canvas id="lab" aria-label="A row of pins that rise under the pointer"></canvas>
<div class="sl"><label for="stiff">Stiffness<input id="stiff" type="range" min="20" max="500" value="190"></label><label for="damp">Damping<input id="damp" type="range" min="2" max="40" value="12"></label></div>
<p>Low damping makes jelly. High damping makes a tired lift. The table uses a stiffness of about 190 and a damping of 17, and each pin&rsquo;s stiffness is off by up to 30 per cent, so a crowd of them never moves in step.</p>
<h2>From a drawing to a height</h2><p>The camera and the shield start as flat silhouettes. For every point inside, the code measures how far it is from the nearest edge. Far from the edge means high, close means low, and that alone turns a flat shape into something rounded.</p>
<h2>Colour hides in the sides</h2><p>At rest you see only the tops, so the table is one quiet colour. The strong colour is painted on the sides, which show only when a pin stands above its neighbours. Nothing lights up unless something moved.</p>
<h2>Where the idea comes from</h2><p>The pin-art toy, where you press your hand into a frame of steel pins, and inFORM, a real motorised pin table built at the MIT Media Lab in 2013.</p>`
}
];
