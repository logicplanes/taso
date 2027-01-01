/** The name as it is written everywhere: the capitals of the Logicplanes wordmark, from the brand repository's `type/words.json`. */
export const WORDMARK = {
  viewBox: "0 -1.5 425.5 103",
  paths: [
    "M0 0H96V20H58.5V100H37.5V20H0V0Z",
    "M79 100 124 0H148L193 100H170L160.5 78H111.5L102 100H79ZM119 60H153L136 21L119 60Z",
    "M294.5 2V21C281.5 19.5 265.5 18.5 249.5 18.5C228.5 18.5 224.5 20.5 224.5 29.5C224.5 37 227.5 39 245 39.5L262.5 40C289.5 41 298.5 48 298.5 69.5C298.5 94.5 287 101.5 250.5 101.5C231.5 101.5 215.5 100 203.5 98V79C216.5 80.5 233.5 81.5 250.5 81.5C272.5 81.5 277 80 277 70C277 62 273.5 60 257 59.5L239 59C212 58 202.5 51 202.5 30C202.5 6 215 -1.5 249.5 -1.5C267.5 -1.5 283.5 0 294.5 2Z",
    "M369.5 -1.5C411.5 -1.5 425.5 11 425.5 50C425.5 89 411.5 101.5 369.5 101.5C327.5 101.5 313.5 89 313.5 50C313.5 11 327.5 -1.5 369.5 -1.5ZM369.5 18.5C341.5 18.5 335.5 24 335.5 50C335.5 76 341.5 81.5 369.5 81.5C397.5 81.5 403.5 76 403.5 50C403.5 24 397.5 18.5 369.5 18.5Z",
  ],
};

/** The name alone; whatever leads somewhere with it brings its own label. */
export function TasoWordmark({ className = "h-14 w-auto" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox={WORDMARK.viewBox} fill="currentColor" className={className}>
      {WORDMARK.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
