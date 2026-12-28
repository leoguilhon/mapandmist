import { formatFormula, type Formula } from '@app/dice';
import { Check, Send } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../copy.js';
import { ToolButton } from '../ui/ToolButton.js';
import { messagesOf, readText, type Line } from './rich-text.js';

const text = copy.story;

/** What the links and numbers of a text do. */
export interface TextActions {
  readonly connected: boolean;
  /** Undefined when nothing has that name. */
  readonly openerOf: (name: string) => (() => void) | undefined;
  readonly onRoll: (formula: Formula) => void;
  /** What a roll does, for the title of its button. */
  readonly rollTitle: (formula: string) => string;
}

interface RichTextProps extends TextActions {
  readonly children: string;
  /** False when it could not be sent; without it nothing is sent from here. */
  readonly onSay?: (message: string) => boolean;
}

/** A text with everything in it that can be opened, rolled or read aloud. */
export function RichText({
  children,
  connected,
  openerOf,
  onRoll,
  rollTitle,
  onSay,
}: RichTextProps) {
  /** What the players already received, by its place in the text. */
  const [said, setSaid] = useState<ReadonlySet<number>>(new Set());
  const lineOf = (line: Line) =>
    line.map(({ text: written, strong, link, roll }, index) => {
      const open = link === undefined ? undefined : openerOf(link);
      const run = open ? (
        <button key={index} type="button" className="text-link" onClick={open}>
          {written}
        </button>
      ) : roll ? (
        <button
          key={index}
          type="button"
          className="text-roll"
          disabled={!connected}
          title={rollTitle(formatFormula(roll))}
          onClick={() => onRoll(roll)}
        >
          {written}
        </button>
      ) : (
        written
      );
      return strong ? <strong key={index}>{run}</strong> : run;
    });
  return (
    <div className="page-text">
      {readText(children).map((block, index) => {
        switch (block.kind) {
          case 'subtitle':
            return <h4 key={index}>{lineOf(block.line)}</h4>;
          case 'paragraph':
            return <p key={index}>{lineOf(block.line)}</p>;
          case 'list':
            return (
              <ul key={index}>
                {block.lines.map((line, place) => (
                  <li key={place}>{lineOf(line)}</li>
                ))}
              </ul>
            );
          case 'aloud':
            return (
              <blockquote key={index}>
                <div>
                  {block.lines.map((line, place) => (
                    <p key={place}>{lineOf(line)}</p>
                  ))}
                </div>
                {onSay && (
                  <ToolButton
                    icon={said.has(index) ? Check : Send}
                    label={said.has(index) ? text.saidAloud : text.sayAloud}
                    disabled={!connected}
                    onClick={() => {
                      if (messagesOf(block.lines).every(onSay)) setSaid(new Set(said).add(index));
                    }}
                  />
                )}
              </blockquote>
            );
          case 'table':
            return (
              <div key={index} className="text-table">
                <table>
                  <thead>
                    <tr>
                      {block.head.map((cell, place) => (
                        <th key={place} scope="col">
                          {lineOf(cell)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, place) => (
                      <tr key={place}>
                        {row.map((cell, column) => (
                          <td key={column}>{lineOf(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
