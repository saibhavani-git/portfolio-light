import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import { CardFilm, CodeFilm, ReviewFilm, VoiceFilm } from "./Films.jsx";
import { DURATION, HEIGHT, PATH_DURATION, PathFilm, WIDTH } from "./PathFilm.jsx";

const films = {
  path: { component: PathFilm, width: WIDTH, height: HEIGHT, duration: PATH_DURATION, loop: false },
  review: { component: ReviewFilm, width: 420, height: 180, duration: DURATION, loop: true },
  voice: { component: VoiceFilm, width: 420, height: 150, duration: DURATION, loop: true },
  card: { component: CardFilm, width: 480, height: 220, duration: 180, loop: true },
  code: { component: CodeFilm, width: 480, height: 210, duration: 220, loop: true },
};

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-film]").forEach((node) => {
  const spec = films[node.dataset.film];
  if (!spec) return;
  createRoot(node).render(
    <Player
      component={spec.component}
      durationInFrames={spec.duration}
      compositionWidth={spec.width}
      compositionHeight={spec.height}
      fps={30}
      autoPlay={!still}
      loop={!still && spec.loop}
      moveToBeginningWhenEnded={false}
      initialFrame={still ? spec.duration - 1 : 0}
      controls={false}
      clickToPlay={false}
      style={{ width: "100%", background: "transparent" }}
    />
  );
});
