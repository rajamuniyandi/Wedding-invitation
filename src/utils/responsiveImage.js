export function getResponsiveBaseName(path) {
  const cleanPath = path?.replace(/^\//, '')

  if (!cleanPath) {
    return null
  }

  const parts = cleanPath.split('/')
  const fileName = parts[parts.length - 1]
  const extensionIndex = fileName.lastIndexOf('.')

  return extensionIndex === -1 ? fileName : fileName.slice(0, extensionIndex)
}

const RESPONSIVE_WIDTHS = [480, 768, 1200, 1600, 2400]
const RESPONSIVE_BASE_NAMES = new Set([
  '4A7A9863.JPG',
  '4A7A9866.JPG',
  '4A7A9872.JPG',
  '4A7A9876.JPG',
  '4A7A9878.JPG',
  '4A7A9879.JPG',
])

export function buildResponsiveImage(path) {
  const baseName = getResponsiveBaseName(path)

  if (!baseName) {
    return {
      src: path,
    }
  }

  if (!RESPONSIVE_BASE_NAMES.has(baseName)) {
    return {
      src: path,
    }
  }

  return {
    src: `/responsive/${baseName}-768.jpg`,
    srcSet: RESPONSIVE_WIDTHS.map(
      (width) => `/responsive/${baseName}-${width}.jpg ${width}w`,
    ).join(', '),
  }
}
