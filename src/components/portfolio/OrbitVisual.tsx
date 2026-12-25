/** A theme-aware, abstract orbital illustration for the portfolio hero. */
export function OrbitVisual() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__halo" />
      <div className="hero-art__label hero-art__label--top">
        <span className="hero-art__label-dot" />
        AI · AGRITECH
      </div>
      <div className="hero-art__label hero-art__label--side">
        <span className="hero-art__label-index">01</span>
        <span>Technology for people</span>
      </div>

      <svg className="hero-art__svg" viewBox="0 0 640 640" role="presentation">
        <defs>
          <radialGradient id="portfolio-orb-surface" cx="33%" cy="27%" r="78%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
            <stop offset="38%" stopColor="var(--fx-cyan)" stopOpacity="0.12" />
            <stop offset="78%" stopColor="var(--fx-violet)" stopOpacity="0.10" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="0.16" />
          </radialGradient>
          <radialGradient id="portfolio-orb-light" cx="30%" cy="26%" r="72%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.20" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <filter id="portfolio-orb-blur" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="17" />
          </filter>
          <clipPath id="portfolio-orb-clip">
            <circle cx="320" cy="320" r="184" />
          </clipPath>
        </defs>

        <ellipse className="hero-art__ring hero-art__ring--back" cx="320" cy="320" rx="255" ry="100" />
        <ellipse className="hero-art__ring hero-art__ring--tilt" cx="320" cy="320" rx="244" ry="150" />

        <circle cx="320" cy="320" r="205" fill="var(--accent)" opacity="0.12" filter="url(#portfolio-orb-blur)" />
        <circle cx="320" cy="320" r="184" className="hero-art__sphere" fill="url(#portfolio-orb-surface)" />
        <circle cx="320" cy="320" r="184" fill="url(#portfolio-orb-light)" />

        <g clipPath="url(#portfolio-orb-clip)">
          <g className="hero-art__grid">
            <ellipse cx="320" cy="320" rx="54" ry="181" />
            <ellipse cx="320" cy="320" rx="112" ry="181" />
            <ellipse cx="320" cy="320" rx="158" ry="181" />
            <ellipse cx="320" cy="320" rx="181" ry="54" />
            <ellipse cx="320" cy="320" rx="181" ry="110" />
            <ellipse cx="320" cy="320" rx="181" ry="157" />
            <path d="M146 282 C208 247 269 251 320 269 C371 287 434 292 495 258" />
            <path d="M143 356 C207 389 269 385 320 368 C375 349 434 348 496 380" />
            <path d="M176 215 C230 239 274 230 320 208 C366 186 412 196 465 220" />
            <path d="M179 425 C232 402 275 411 320 432 C366 453 412 444 461 420" />
          </g>
          <path className="hero-art__meridian" d="M320 137 C255 211 253 426 320 503 C387 426 385 211 320 137Z" />
          <path className="hero-art__meridian" d="M320 137 C286 224 286 416 320 503 C354 416 354 224 320 137Z" />
          <path className="hero-art__contour" d="M165 291 C210 268 226 276 249 298 C273 321 299 321 319 301 C346 274 366 271 390 292 C415 315 441 314 477 286" />
          <path className="hero-art__contour" d="M160 346 C197 369 228 371 252 348 C277 324 296 326 322 350 C348 374 371 378 396 355 C421 332 447 331 480 356" />
        </g>

        <circle cx="320" cy="320" r="184" className="hero-art__rim" />
        <ellipse className="hero-art__ring hero-art__ring--front" cx="320" cy="320" rx="255" ry="100" />
        <path className="hero-art__orbit-path" d="M90 374 C175 522 423 548 545 318" />
        <circle className="hero-art__node hero-art__node--one" cx="120" cy="404" r="5" />
        <circle className="hero-art__node hero-art__node--two" cx="491" cy="222" r="4" />
        <circle className="hero-art__node hero-art__node--three" cx="465" cy="462" r="3" />
        <circle className="hero-art__spark" cx="191" cy="189" r="2.5" />
        <circle className="hero-art__spark" cx="450" cy="163" r="2" />
      </svg>

      <div className="hero-art__label hero-art__label--bottom">
        <span className="hero-art__pulse" />
        PEOPLE · PLANET · PROGRESS
      </div>
    </div>
  );
}