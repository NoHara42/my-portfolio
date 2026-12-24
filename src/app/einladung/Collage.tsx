import styles from "./einladung.module.css";

/** A bird and a heart, snipped from coloured paper and hung on pencil lines. */
export function Collage() {
  return (
    <svg viewBox="0 0 390 236" className={styles.collage} aria-hidden="true">
      <defs>
        <filter id="snipped" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="7"
          />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
      </defs>
      <g filter="url(#snipped)">
        <g fill="none" stroke="#231f30" strokeWidth="1.6">
          <path d="M212-4c-3 22 3 40 0 76" />
          <path d="M45-4c2 20-2 34 1 56" />
        </g>
        <path d="M44 63 31 48 14 54l-3 20 14 21 17 14Z" fill="#e4432d" />
        <path d="m49 62 11-14 18 5 5 17-13 22-23 17Z" fill="#f29bb2" />
        <path d="m98 134 19-31 34-6 14 30-14 34-39-2Z" fill="#f29bb2" />
        <path d="m92 128-37 16 43 10Z" fill="#231f30" />
        <path d="m170 121 14-46 59-25 21 45-41 45Z" fill="#2440b8" />
        <path d="m155 164 15-34 45 16 11 62-47-5Z" fill="#e4432d" />
        <path d="m231 145 38-42 36 30-19 46-52 27Z" fill="#17714c" />
        <path d="m311 127 52-41 13 40-44 25Z" fill="#fff" />
        <path d="m306 145 22 12 36 13-23 21-48-14Z" fill="#2440b8" />
        <path d="m122 117 9-4 8 7-3 9-11 1Z" fill="#fff" />
        <path d="m127 119 6 0 1 6-6 1Z" fill="#231f30" />
      </g>
    </svg>
  );
}
