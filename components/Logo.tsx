import React from 'react';

interface LogoProps {
    className?: string;
    variant?: 'horizontal' | 'stacked' | 'icon';
    theme?: 'dark' | 'light';
    neon?: boolean;
    white?: boolean;
    themed?: boolean;
}

const Logo: React.FC<LogoProps> = ({
    className = "h-12",
    variant = 'horizontal',
    theme = 'dark',
    neon = false,
    white = false,
    themed = false
}) => {
    // Logic to choose the source based on variant
    let logoSrc = '/assets/brand/logo-horizontal.png';
    if (variant === 'stacked') {
        logoSrc = '/assets/brand/logo-stacked.png';
    } else if (variant === 'icon') {
        logoSrc = '/assets/brand/logo-icon.png';
    }

    // Filters
    const whiteFilters = (white || neon || themed) ? 'brightness(0) invert(1)' : '';
    const glowFilters = neon ? 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.8)) drop-shadow(0 0 15px rgba(0, 102, 255, 0.4))' : '';
    const shadowFilters = (theme === 'dark' && !neon) ? 'drop-shadow(0 0 10px rgba(0, 102, 255, 0.2))' : '';
    
    // Tint for the blue/ocean part
    const blueTintFilter = 'sepia(1) saturate(5) hue-rotate(180deg) brightness(0.8) contrast(1.2) drop-shadow(0 0 5px rgba(0, 240, 255, 0.4))';

    if (themed && variant === 'horizontal') {
        return (
            <div className={`relative ${className} flex items-center`}>
                {/* Layer 1: Blue Part (Wave + Ocean) */}
                <img
                    src={logoSrc}
                    alt=""
                    className="h-full w-auto object-contain absolute inset-0 transition-all duration-300"
                    style={{
                        filter: `${whiteFilters} ${blueTintFilter} ${glowFilters}`.trim(),
                        clipPath: 'inset(0 40% 0 0)' // Keeps the wave and "ocean"
                    }}
                />
                {/* Layer 2: White Part (Group) */}
                <img
                    src={logoSrc}
                    alt="Ocean Group Logo"
                    className="h-full w-auto object-contain transition-all duration-300"
                    style={{
                        filter: `${whiteFilters} ${glowFilters} ${shadowFilters}`.trim(),
                        clipPath: 'inset(0 0 0 60%)' // Keeps the "group"
                    }}
                />
            </div>
        );
    }

    return (
        <img
            src={logoSrc}
            alt="Ocean Group Logo"
            className={`${className} object-contain transition-all duration-300`}
            style={{
                filter: `${whiteFilters} ${glowFilters} ${shadowFilters}`.trim()
            }}
        />
    );
};

export default Logo;
