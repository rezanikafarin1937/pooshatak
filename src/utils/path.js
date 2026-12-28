
export const basePath = "";

export const publicPath = (path) => {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
};

export function productImagePath(filename) {
  return publicPath(`/images/products/${filename}.webp`);
}

export function productThumbnailPath(filename) {
  return publicPath(`/images/products/${filename}.webp`);
}
