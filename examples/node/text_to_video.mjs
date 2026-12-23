// Text to video: a prompt in, a video with sound out.

import { make } from "./tikiapi.mjs";

await make("text_to_video", {
  model: "muse-video-2",
  prompt: "A jazz trio of raccoons plays in an alley behind a restaurant, one drums on trash cans. Slow dolly in, wet asphalt, warm light from a kitchen door, live double bass",
  duration: 5,
  aspect_ratio: "16:9",
  resolution: "720p",
});
