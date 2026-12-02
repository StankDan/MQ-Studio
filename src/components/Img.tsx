import { imageInfo, ImageRef } from '../data/projects';
import { useLang } from '../i18n';

interface ImgProps extends Pick<ImageRef, 'project' | 'file' | 'alt' | 'focus'> {
  sizes?: string;
  className?: string;
  eager?: boolean;
  /** Pass true for decorative images (empty alt). */
  decorative?: boolean;
}

/** Responsive WebP image with intrinsic size (prevents layout shift). */
export default function Img({ project, file, alt, focus, sizes = '100vw', className, eager, decorative }: ImgProps) {
  const lang = useLang();
  // Looks up the generated WebP sizes and dimensions for this project image
  const info = imageInfo(project, file);
  return (
    <img
      className={className}
      src={info.src}
      srcSet={info.srcSet}
      sizes={sizes}
      width={info.width}
      height={info.height}
      alt={decorative ? '' : alt[lang]}
      style={focus ? { objectPosition: focus } : undefined}
      // eager = above-the-fold image (hero): load immediately with high priority
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      {...(eager ? { fetchpriority: 'high' } : {})}
    />
  );
}
