import { useState } from 'react'
import PropTypes from 'prop-types'

/**
 * ImageWithSkeleton Component
 * Displays a pulsing skeleton placeholder while the image loads.
 *
 * Pass `width`/`height` (intrinsic size) so the browser can reserve space and
 * avoid layout shift, and `eager` for above-the-fold images (LCP).
 *
 * @param {Object} props
 * @param {string} props.src - Image source URL
 * @param {string} props.alt - Image alt text
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.darkMode - Whether dark mode is active
 * @param {number} [props.width] - Intrinsic width of the image
 * @param {number} [props.height] - Intrinsic height of the image
 * @param {boolean} [props.eager] - Load immediately with high priority (above the fold)
 * @param {string} [props.sizes] - Responsive sizes hint
 */
const ImageWithSkeleton = ({
    src,
    alt,
    className = '',
    darkMode = false,
    width,
    height,
    eager = false,
    sizes,
}) => {
    const [isLoaded, setIsLoaded] = useState(false)
    const [hasError, setHasError] = useState(false)

    return (
        <div className='relative w-full h-full'>
            {/* Skeleton placeholder */}
            {!isLoaded && (
                <div
                    className='absolute inset-0 rounded-xl animate-pulse overflow-hidden'
                    style={{
                        backgroundColor: darkMode ? '#1f2937' : '#f3f4f6',
                    }}
                >
                    <div
                        className='absolute inset-0 rounded-xl'
                        style={{
                            // longhands only — mixing `background` with `backgroundSize`
                            // makes React warn about shorthand/longhand conflicts
                            backgroundImage: darkMode
                                ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)'
                                : 'linear-gradient(90deg, transparent, rgba(0,0,0,0.05), transparent)',
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: '200% 100%',
                            animation: 'shimmer 1.5s infinite',
                        }}
                    />
                </div>
            )}

            {/* Actual image */}
            <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes={sizes}
                loading={eager ? 'eager' : 'lazy'}
                fetchPriority={eager ? 'high' : 'auto'}
                decoding='async'
                onLoad={() => setIsLoaded(true)}
                onError={() => setHasError(true)}
                className={`max-w-full transition-opacity duration-500 ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                } ${className}`}
                style={{ visibility: hasError ? 'hidden' : 'visible' }}
            />

            {/* Error fallback */}
            {hasError && (
                <div
                    className='absolute inset-0 flex items-center justify-center rounded-xl'
                    style={{
                        backgroundColor: darkMode ? '#1f2937' : '#f3f4f6',
                    }}
                >
                    <span className='text-xs' style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>
                        Failed to load
                    </span>
                </div>
            )}
        </div>
    )
}

ImageWithSkeleton.propTypes = {
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    className: PropTypes.string,
    darkMode: PropTypes.bool,
    width: PropTypes.number,
    height: PropTypes.number,
    eager: PropTypes.bool,
    sizes: PropTypes.string,
}

export default ImageWithSkeleton
