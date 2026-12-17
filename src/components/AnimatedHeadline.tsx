import React from 'react';

interface Segment {
  text: string;
  highlight?: boolean;
}

interface AnimatedHeadlineProps {
  segments: Segment[];
  className?: string;
}

/**
 * Monta a headline letra a letra suavemente assim que a página abre,
 * mantendo as palavras intactas para quebra de linha natural.
 */
export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  segments,
  className = '',
}) => {
  const fullText = segments.map((s) => s.text).join('');
  let charIndex = 0;

  return (
    <h1 className={className} aria-label={fullText}>
      {segments.map((seg, segIdx) => {
        const tokens = seg.text.split(/(\s+)/);
        return (
          <React.Fragment key={segIdx}>
            {tokens.map((token, tokIdx) => {
              if (/^\s+$/.test(token)) {
                return <React.Fragment key={`${segIdx}-${tokIdx}`}> </React.Fragment>;
              }
              return (
                <span
                  key={`${segIdx}-${tokIdx}`}
                  aria-hidden="true"
                  className={`inline-block whitespace-nowrap ${
                    seg.highlight ? 'italic' : ''
                  }`}
                >
                  {Array.from(token).map((ch, cIdx) => {
                    const delayMs = 90 + charIndex * 28;
                    charIndex += 1;
                    return (
                      <span
                        key={cIdx}
                        style={{ animationDelay: `${delayMs}ms` }}
                        className={`animate-letter ${
                          seg.highlight ? 'gold-gradient-text' : ''
                        }`}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </React.Fragment>
        );
      })}
    </h1>
  );
};
