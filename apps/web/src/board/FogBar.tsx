import type { Scene } from '@app/shared';
import { CloudFog, Eye, Lasso, SquareDashed, Undo2 } from 'lucide-react';
import { copy } from '../copy.js';
import { ToolButton } from '../ui/ToolButton.js';
import type { FogTool } from './board-view.js';

const text = copy.fog;

interface FogBarProps {
  readonly fog: Scene['fog'];
  readonly tool: FogTool;
  readonly onTool: (tool: FogTool) => void;
  readonly connected: boolean;
  readonly onUndo: () => void;
  /** Reveals or covers the whole map. */
  readonly onEverything: (reveals: boolean) => void;
  readonly onTurn: (on: boolean) => void;
}

/** What the game master does with the fog of the scene on screen. */
export function FogBar({
  fog,
  tool,
  onTool,
  connected,
  onUndo,
  onEverything,
  onTurn,
}: FogBarProps) {
  if (!fog) {
    return (
      <div className="fog-bar" role="toolbar" aria-label={text.title}>
        <p>{text.off}</p>
        <button
          type="button"
          className="button button-primary"
          disabled={!connected}
          onClick={() => onTurn(true)}
        >
          <CloudFog aria-hidden />
          {text.turnOn}
        </button>
      </div>
    );
  }
  return (
    <div className="fog-bar" role="toolbar" aria-label={text.title}>
      <div className="segments" role="group" aria-label={text.does}>
        {[true, false].map((reveals) => {
          const Icon = reveals ? Eye : CloudFog;
          return (
            <button
              key={String(reveals)}
              type="button"
              aria-pressed={tool.reveals === reveals}
              onClick={() => onTool({ ...tool, reveals })}
            >
              <Icon aria-hidden />
              {reveals ? text.reveal : text.cover}
            </button>
          );
        })}
      </div>
      <div className="fog-bar-group" role="group" aria-label={text.shape}>
        <ToolButton
          icon={SquareDashed}
          label={text.shapes.rectangle}
          pressed={tool.shape === 'rectangle'}
          onClick={() => onTool({ ...tool, shape: 'rectangle' })}
        />
        <ToolButton
          icon={Lasso}
          label={text.shapes.outline}
          pressed={tool.shape === 'outline'}
          onClick={() => onTool({ ...tool, shape: 'outline' })}
        />
      </div>
      <ToolButton
        icon={Undo2}
        label={text.undo}
        disabled={!connected || fog.length === 0}
        onClick={onUndo}
      />
      <div className="fog-bar-group">
        <button
          type="button"
          className="button button-quiet"
          disabled={!connected}
          onClick={() => onEverything(true)}
        >
          {text.revealAll}
        </button>
        <button
          type="button"
          className="button button-quiet"
          disabled={!connected}
          onClick={() => onEverything(false)}
        >
          {text.coverAll}
        </button>
        <button
          type="button"
          className="button button-quiet"
          disabled={!connected}
          onClick={() => onTurn(false)}
        >
          {text.turnOff}
        </button>
      </div>
    </div>
  );
}
