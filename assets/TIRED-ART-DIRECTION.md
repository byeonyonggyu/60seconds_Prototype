# Exhausted character sprites

Built-in image_gen was used to edit the existing four characters. Outputs: minwoo-tired.png, sugyeong-tired.png, junho-tired.png, seoyeon-tired.png. Final outputs were verified as RGBA with transparent corner pixels.

Initial prompt: Edit this exact character sprite into an exhausted / low-health state for the same dystopian visual novel. Preserve identity, age, hairstyle, clothing, palette, rendering style, canvas and framing. Half-lidded eyes, subtle under-eye shadows, slightly furrowed brows, parted lips, lowered shoulders, slightly bowed head. No wounds or blood. Transparent background.

Final regeneration prompt (minwoo, sugyeong, junho): Create a transparent-background PNG game character sprite. Use the reference as identity and costume reference. Same person with an exhausted facial expression: drooping eyelids, fatigue under eyes, bowed head, relaxed shoulders. Keep exact costume and face identity and age, thigh-up framing, same style. Transparent background cutout asset for game engine, RGBA with alpha channel. No checkerboard texture or white backdrop. Generate a new illustration on transparent background with delicate clean edges.

Final extraction prompt (seoyeon): Background extraction ONLY. Remove the entire grey-white checkerboard pattern outside and between this character's hair and body. It is a fake transparency background and must be replaced with REAL transparent pixels in an RGBA PNG. Keep the person exactly unchanged, with the same exhausted facial expression, pose, hair and clothes. Preserve original dimensions. Output a clean character cutout with actual alpha transparency. NO CHECKERBOARD, NO SOLID BACKGROUND, no white, no black background; actual alpha=0 outside silhouette.
