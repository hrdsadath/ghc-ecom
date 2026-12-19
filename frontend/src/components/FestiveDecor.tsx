import React from 'react';

interface SvgProps {
    className?: string;
    size?: number;
}

/**
 * Editorial 4-point champagne star accent.
 */
export const FestiveStarIcon: React.FC<SvgProps> = ({ className = '', size = 14 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
    >
        <path
            d="M12 2.2C12.55 7.45 14.3 9.7 21.8 12C14.3 14.3 12.55 16.55 12 21.8C11.45 16.55 9.7 14.3 2.2 12C9.7 9.7 11.45 7.45 12 2.2Z"
            fill="currentColor"
        />
    </svg>
);

/**
 * Minimalist heritage pine/holly mark with a single velvet burgundy berry.
 */
export const FestiveHollyMark: React.FC<SvgProps> = ({ className = '', size = 18 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 28 20"
        fill="none"
        aria-hidden="true"
        className={className}
    >
        <path
            d="M13 11.5C9.8 6.8 5.2 4.5 1.8 5.2C2.8 8.9 5.5 11.8 10.6 13.4C11.5 13.7 12.4 13.1 13 11.5Z"
            fill="#1f4c37"
        />
        <path
            d="M15 11.5C18.2 6.8 22.8 4.5 26.2 5.2C25.2 8.9 22.5 11.8 17.4 13.4C16.5 13.7 15.6 13.1 15 11.5Z"
            fill="#163226"
        />
        <path d="M12.2 12.4L5.2 7.6" stroke="#c9a35b" strokeWidth="0.7" strokeOpacity="0.65" strokeLinecap="round" />
        <path d="M15.8 12.4L22.8 7.6" stroke="#c9a35b" strokeWidth="0.7" strokeOpacity="0.65" strokeLinecap="round" />
        <circle cx="14" cy="12.2" r="2.7" fill="#7a1829" stroke="#e6cfa0" strokeWidth="0.6" />
        <circle cx="13.2" cy="11.3" r="0.75" fill="#f7dde2" fillOpacity="0.7" />
        <circle cx="11.1" cy="14.9" r="1.45" fill="#9a2135" />
        <circle cx="16.9" cy="14.9" r="1.45" fill="#631220" />
    </svg>
);

/**
 * Tailored luxury velvet & champagne-trimmed Christmas hat ornament
 * designed to perch atop the main landing page hero banner.
 */
export const ChristmasHat: React.FC<{ className?: string }> = ({ className = '' }) => (
    <svg
        viewBox="0 0 220 180"
        fill="none"
        role="img"
        aria-label="Festive velvet Christmas hat ornament"
        className={`festive-hat select-none ${className}`}
    >
        <defs>
            <linearGradient id="ghc-hat-velvet" x1="28" y1="128" x2="176" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#651220" />
                <stop offset="32%" stopColor="#941d31" />
                <stop offset="58%" stopColor="#aa243a" />
                <stop offset="85%" stopColor="#751525" />
                <stop offset="100%" stopColor="#4c0c17" />
            </linearGradient>
            <linearGradient id="ghc-hat-fold" x1="65" y1="45" x2="160" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3c0811" stopOpacity="0.62" />
                <stop offset="55%" stopColor="#5e0f1d" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#3c0811" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ghc-hat-sheen" x1="55" y1="90" x2="130" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffdbe0" stopOpacity="0" />
                <stop offset="48%" stopColor="#ffdbe0" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#ffdbe0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ghc-hat-gold" x1="16" y1="120" x2="146" y2="132" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9e7627" />
                <stop offset="35%" stopColor="#ebd4a2" />
                <stop offset="68%" stopColor="#c5973b" />
                <stop offset="100%" stopColor="#845f18" />
            </linearGradient>
            <linearGradient id="ghc-hat-fur" x1="20" y1="122" x2="146" y2="162" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fffdf9" />
                <stop offset="52%" stopColor="#f8f2e7" />
                <stop offset="100%" stopColor="#e6dbc7" />
            </linearGradient>
            <radialGradient id="ghc-hat-pom" cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="58%" stopColor="#f7f0e3" />
                <stop offset="100%" stopColor="#ded2ba" />
            </radialGradient>
        </defs>

        {/* Draped velvet crown */}
        <path
            d="M27 129C31 92 48 56 79 34C109 13 145 14 166 42C177 57 183 78 189 96C191 103 185 108 179 107C167 104 156 89 144 74C135 63 124 62 119 72C113 86 125 110 135 129L27 129Z"
            fill="url(#ghc-hat-velvet)"
        />

        {/* Sculpted velvet drape folds & inner shadow */}
        <path
            d="M119 72C125 60 138 56 150 68C163 82 172 99 182 104C173 84 163 63 149 48C136 35 115 29 94 37C109 36 122 44 127 57C121 59 116 64 119 72Z"
            fill="url(#ghc-hat-fold)"
        />
        <path
            d="M44 118C52 86 68 58 92 42C102 36 112 34 121 36C106 43 92 58 84 78C76 96 71 112 68 124L44 118Z"
            fill="url(#ghc-hat-sheen)"
        />
        <path
            d="M89 124C94 102 102 82 114 68"
            stroke="#4c0c17"
            strokeOpacity="0.4"
            strokeWidth="2.2"
            strokeLinecap="round"
        />
        <path
            d="M148 48C158 61 166 77 173 94"
            stroke="#e8c3c8"
            strokeOpacity="0.22"
            strokeWidth="1.8"
            strokeLinecap="round"
        />

        {/* Champagne gold piping cord above cuff */}
        <path
            d="M23 128C48 119 106 119 140 129"
            stroke="url(#ghc-hat-gold)"
            strokeWidth="3.2"
            strokeLinecap="round"
        />
        <path
            d="M26 125.5C50 116.8 106 116.8 137 126"
            stroke="#fff7e2"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            strokeLinecap="round"
        />

        {/* Delicate couture holly pin on brim corner */}
        <g transform="translate(36 105) rotate(-14) scale(0.95)">
            <path d="M12 10C8.5 5.5 4 4 1 5C2.2 8.2 5.2 10.6 10.2 11.7Z" fill="#1b4230" />
            <path d="M13 10C16 5.5 20.5 4 23.5 5C22.2 8.2 19.3 10.6 14.3 11.7Z" fill="#132e22" />
            <circle cx="12.5" cy="10.4" r="2.6" fill="#c9a35b" />
            <circle cx="11.7" cy="9.6" r="0.8" fill="#fff7e0" fillOpacity="0.85" />
        </g>

        {/* Plush ivory shearling trim cuff */}
        <path
            d="M18 135C15 129 19 122 27 122C32 117 42 116 49 120C57 114 70 114 79 119C89 114 102 115 110 120C119 116 130 118 136 124C144 125 148 133 144 140C147 148 141 155 132 154C124 159 111 159 103 154C92 159 77 159 67 154C56 159 42 159 33 153C23 154 15 147 18 139C16 138 17 136 18 135Z"
            fill="url(#ghc-hat-fur)"
            stroke="#dfd2b9"
            strokeWidth="1.2"
        />
        {/* Subtle shearling texture wisps */}
        <path
            d="M32 141C38 146 47 146 53 141M64 142C72 148 84 148 92 142M104 142C111 147 121 146 127 141"
            stroke="#d8c8aa"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeOpacity="0.7"
        />
        <path
            d="M28 128C36 124 44 124 50 128M62 126C72 122 82 122 90 126M102 127C111 124 121 125 128 129"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeOpacity="0.85"
        />

        {/* Fluffy ivory pom-pom with champagne sparkle */}
        <g transform="translate(186 105)">
            <circle cx="0" cy="0" r="17.5" fill="url(#ghc-hat-pom)" stroke="#dfd2b9" strokeWidth="1.1" />
            <path d="M-9 -6C-5 -11 3 -12 8 -8" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.9" />
            <path d="M-7 8C-2 11 5 11 9 7" stroke="#d5c6a8" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.65" />
            <path
                d="M17 -20C17.4 -16.8 18.6 -15.6 22 -15C18.6 -14.4 17.4 -13.2 17 -10C16.6 -13.2 15.4 -14.4 12 -15C15.4 -15.6 16.6 -16.8 17 -20Z"
                fill="#c9a35b"
                className="festive-twinkle"
            />
        </g>

        {/* Subtle golden accent star near crown tip */}
        <path
            d="M118 10C118.45 14.2 119.9 15.65 124 16.2C119.9 16.75 118.45 18.2 118 22.4C117.55 18.2 116.1 16.75 112 16.2C116.1 15.65 117.55 14.2 118 10Z"
            fill="#d4af5a"
            className="festive-twinkle"
        />
    </svg>
);

/**
 * Delicate pine & champagne-gold corner filigree for editorial banners.
 */
export const FestiveCornerSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
    <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
    >
        <path
            d="M8 80C18 54 34 34 62 18"
            stroke="#c9a35b"
            strokeWidth="1"
            strokeOpacity="0.45"
            strokeLinecap="round"
        />
        <path
            d="M18 62C12 52 10 44 12 36C18 42 22 49 24 56"
            fill="#163226"
            fillOpacity="0.16"
        />
        <path
            d="M32 45C24 38 22 30 24 22C31 28 36 35 37 41"
            fill="#163226"
            fillOpacity="0.14"
        />
        <path
            d="M27 52C36 53 44 51 50 47C43 44 35 45 28 48"
            fill="#1f4c37"
            fillOpacity="0.14"
        />
        <circle cx="24" cy="56" r="2.2" fill="#7a1829" fillOpacity="0.45" />
        <circle cx="38" cy="40" r="1.8" fill="#c9a35b" fillOpacity="0.6" />
        <circle cx="14" cy="68" r="1.5" fill="#c9a35b" fillOpacity="0.45" />
    </svg>
);

const SNOW_MOTES = [
    { left: '4%', size: 4, duration: '19s', delay: '-2s', sway: '18px', opacity: 0.55, tone: 'gold' },
    { left: '11%', size: 3, duration: '24s', delay: '-9s', sway: '-14px', opacity: 0.45, tone: 'ivory' },
    { left: '19%', size: 5, duration: '21s', delay: '-5s', sway: '22px', opacity: 0.4, tone: 'ivory' },
    { left: '27%', size: 3, duration: '17s', delay: '-11s', sway: '-16px', opacity: 0.5, tone: 'gold' },
    { left: '36%', size: 4, duration: '26s', delay: '-14s', sway: '15px', opacity: 0.35, tone: 'ivory' },
    { left: '44%', size: 3, duration: '20s', delay: '-3s', sway: '-20px', opacity: 0.45, tone: 'gold' },
    { left: '53%', size: 5, duration: '23s', delay: '-16s', sway: '14px', opacity: 0.4, tone: 'ivory' },
    { left: '61%', size: 3, duration: '18s', delay: '-7s', sway: '-12px', opacity: 0.5, tone: 'gold' },
    { left: '69%', size: 4, duration: '25s', delay: '-12s', sway: '19px', opacity: 0.38, tone: 'ivory' },
    { left: '77%', size: 3, duration: '22s', delay: '-4s', sway: '-18px', opacity: 0.52, tone: 'gold' },
    { left: '84%', size: 5, duration: '20s', delay: '-15s', sway: '16px', opacity: 0.42, tone: 'ivory' },
    { left: '92%', size: 3, duration: '23s', delay: '-8s', sway: '-15px', opacity: 0.48, tone: 'gold' },
] as const;

/**
 * Whisper-light floating champagne-gold & ivory winter motes.
 * Pure CSS animation, zero timers, respects prefers-reduced-motion.
 */
export const FestiveSnowfall: React.FC = () => (
    <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
        {SNOW_MOTES.map((mote, index) => (
            <span
                key={index}
                className="festive-mote"
                style={{
                    left: mote.left,
                    width: `${mote.size}px`,
                    height: `${mote.size}px`,
                    background:
                        mote.tone === 'gold'
                            ? 'radial-gradient(circle, rgba(212,175,90,0.85) 0%, rgba(201,163,91,0.2) 70%, transparent 100%)'
                            : 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(226,216,196,0.45) 75%, transparent 100%)',
                    boxShadow:
                        mote.tone === 'gold'
                            ? '0 0 8px rgba(201, 163, 91, 0.35)'
                            : '0 0 6px rgba(255, 255, 255, 0.7)',
                    ['--mote-duration' as string]: mote.duration,
                    ['--mote-delay' as string]: mote.delay,
                    ['--mote-sway' as string]: mote.sway,
                    ['--mote-opacity' as string]: String(mote.opacity),
                }}
            />
        ))}
    </div>
);

interface FestiveRibbonProps {
    showConcierge?: boolean;
}

/**
 * Top Heritage Pine & Champagne Gold announcement ribbon for all storefront pages.
 * Never reveals any coupon code — invites customers to apply their code at checkout.
 */
export const FestiveRibbon: React.FC<FestiveRibbonProps> = ({ showConcierge = true }) => (
    <aside aria-label="Store festive announcement" className="festive-ribbon relative z-50 px-4 py-2 text-center">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs tracking-[0.06em]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3dca8]">
                <FestiveStarIcon size={11} className="text-[#dfc078] festive-twinkle" />
                Christmas &amp; New Year 2027
            </span>
            <span className="hidden text-[#dfc078]/45 sm:inline" aria-hidden="true">·</span>
            <span className="font-medium text-[#f8efe0]">
                20% Off Every Piece — Apply Your Festive Code at Checkout
            </span>
            {showConcierge && (
                <>
                    <span className="hidden text-[#dfc078]/45 md:inline" aria-hidden="true">|</span>
                    <a
                        href="tel:+918138003232"
                        className="hidden font-semibold text-[#ebd4a2] transition-colors hover:text-white md:inline"
                    >
                        Concierge: +91 81380 03232
                    </a>
                </>
            )}
        </div>
    </aside>
);

interface FestivePrivilegeNoteProps {
    variant?: 'card' | 'inline' | 'minimal';
    className?: string;
}

/**
 * Refined callout referencing the 20% Christmas & New Year discount on every product
 * via coupon code at checkout, without ever exposing the code itself.
 */
export const FestivePrivilegeNote: React.FC<FestivePrivilegeNoteProps> = ({
    variant = 'card',
    className = '',
}) => {
    if (variant === 'minimal') {
        return (
            <p className={`inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6e1c2b] ${className}`}>
                <FestiveStarIcon size={10} className="shrink-0 text-[#b48a37]" />
                <span>Season’s Privilege: 20% off with your festive code at checkout</span>
            </p>
        );
    }

    if (variant === 'inline') {
        return (
            <div
                className={`festive-badge px-3.5 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide ${className}`}
            >
                <FestiveHollyMark size={16} className="shrink-0" />
                <span>
                    <strong className="font-semibold text-[#7a1829]">20% Off Every Piece</strong>
                    <span className="mx-1.5 text-[#b48a37]/70" aria-hidden="true">·</span>
                    <span className="text-[#163226]">Christmas &amp; New Year code at checkout</span>
                </span>
            </div>
        );
    }

    return (
        <div className={`festive-privilege-card flex items-start gap-3.5 rounded-2xl p-4 sm:px-5 sm:py-4 ${className}`}>
            <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#c9a35b]/40 bg-white/85 shadow-sm">
                <FestiveHollyMark size={20} />
            </div>
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7a1829]">
                        Season’s Privilege
                    </span>
                    <span className="text-[10px] text-[#b48a37]" aria-hidden="true">·</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#163226]">
                        Christmas &amp; New Year 2027
                    </span>
                </div>
                <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#2c261f]">
                    Enjoy <strong className="font-semibold text-[#163226]">20% off every piece</strong> — simply enter your private festive coupon code at checkout.
                </p>
            </div>
        </div>
    );
};
