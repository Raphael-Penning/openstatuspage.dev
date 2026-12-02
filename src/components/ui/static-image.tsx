import { getImageProps, type ImageProps } from "next/image";
import { preload } from "react-dom";

/**
 * `next/image` rendered on the server only. Same props, same `<img>` output
 * (srcset, sizes, lazy loading, decoding), but without the client component,
 * so no image runtime is shipped to the browser. `preload` still emits the
 * preload hint for the hero screenshot.
 */
export function StaticImage(props: ImageProps) {
  const { props: img } = getImageProps(props);
  if (props.preload && img.src) {
    preload(img.src, {
      as: "image",
      imageSrcSet: img.srcSet,
      imageSizes: img.sizes,
    });
  }
  // The optimized src and srcSet come from getImageProps, so a plain <img> is correct here.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...img} alt={props.alt} />;
}
