# Screening Room

## Page and identity

Roman Groiss’s name heads the page. A short byline and links to Games, About and Contact complete the masthead. The feature, game shelf, biography and contact row follow in that order. The palette uses charcoal (#171518), warm white (#fff7eb) and peach (#ecc5b5). Use the locally hosted Barlow Condensed for headings, Space Grotesk for interface and body copy, and the game's Balsamiq Sans Bold for Cat Mafia.

## Featured game

Show Nacho’s portrait from the lair, the game title, the separate working-title qualifier and a short description of the game. The title opens the Cat Mafia entry. Preview opens a circular iris onto a silent pizzeria raid and changes to Pause during playback. When the clip ends, the portrait returns. Load the video on demand.

## Game shelf

Five artwork buttons open details below the shelf in newest-first order. The shelf uses five columns on wide screens, three on tablets and two on phones. Expanded entries share a grid row sized to fit the tallest project at the current width. Only the selected entry is visible and interactive. Its URL can be shared directly. Escape collapses the row and returns focus to its poster.

Cat Mafia opens by default. Every 12 seconds the shelf advances while at least half the posters are in view. Hovering over the posters or the open card pauses the timer. Choosing a game, opening a project link, or focusing a poster leaves the choice with the visitor. The control next to Games pauses or restarts rotation. Both the site motion preference and the operating system's reduced-motion preference apply.

The Cat Mafia entry uses the game's animated paw tile. The title and working-title qualifier sit directly on the tile with a short dark text shadow. Fit the solid brown backing to the description. Keep its fill edge at the middle of the painted outline using a 4px layout border, 8px paint width and 10-unit source slices. Project facts use a localised hyphen separator. YSIITU uses its lava shader with a local still fallback.

Heavy Wake uses its forest landscape behind the capsule, with shading under the copy. UBER//DOSE uses teal print grain and mint scanlines.

The eye-tracking game's capsule centers IGRASANIHTDMPFAAI on a vignetted crop of the lecture hall. Its expanded entry pairs the full screenshot with cyan and coral waveforms from the in-game lecture. The graph grid fades behind the copy.

## Motion and accessibility

The portrait responds to mouse movement on desktop. Touch users can play the film using the same button. The footer motion control pauses decorative effects and saves the preference. An operating-system reduced-motion setting disables decoration while preserving explicit playback. Pause the film offscreen and in hidden tabs.

Keep focus visible, all poster buttons keyboard-operable, and image alternatives and controls localised. Preserve the skip link and public section and project anchors. Bind all visible strings and accessible names to `localization.js`.

## Delivery

GitHub Pages serves the plain HTML, CSS, local assets and JavaScript from the repository root. The optional lava shader is imported when the visitor opens the relevant project on a supported desktop. Asset origins and licences are recorded in `docs/external-sources.md`.
