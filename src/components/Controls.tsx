import { queueMove } from "../stores/player";
import useEventListeners from "../hooks/useEventListeners";
import "./Controls.css";

export function Controls() {
  useEventListeners();

  return (
    <div id="controls">
      <div className="controls-pad">
        <button onClick={() => queueMove("forward")} aria-label="Forward">
          ▲
        </button>
        <button onClick={() => queueMove("left")} aria-label="Left">
          ◀
        </button>
        <button onClick={() => queueMove("backward")} aria-label="Backward">
          ▼
        </button>
        <button onClick={() => queueMove("right")} aria-label="Right">
          ▶
        </button>
      </div>
    </div>
  );
}
