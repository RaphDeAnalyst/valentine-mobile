const maxSourceBytes = 20 * 1024 * 1024
const maxDataUrlLength = 900_000
const outputDimensions = [1400, 1200, 1000, 800]
const jpegQualities = [0.8, 0.68, 0.56]

export async function compressProductImage(file) {
  if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Choose a JPG, PNG or WebP image.')
  }
  if (file.size > maxSourceBytes) {
    throw new Error('Image is too large to process. Choose an image under 20 MB.')
  }

  let imageUrl
  const image = new Image()
  try {
    imageUrl = URL.createObjectURL(file)
    await new Promise((resolve, reject) => {
      image.onload = resolve
      image.onerror = () => reject(new Error('Could not read this image. Try another file.'))
      image.src = imageUrl
    })

    for (const maxDimension of outputDimensions) {
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Image processing is unavailable in this browser.')
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(image, 0, 0, canvas.width, canvas.height)

      for (const quality of jpegQualities) {
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        if (dataUrl.length <= maxDataUrlLength) return dataUrl
      }
    }
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Could not read this image')) throw error
    if (error instanceof Error && error.message.startsWith('Image processing is unavailable')) throw error
    throw new Error('Could not process this image. Try a different JPG, PNG or WebP file.', { cause: error })
  } finally {
    if (imageUrl) URL.revokeObjectURL(imageUrl)
  }

  throw new Error('Image is too large after compression. Choose a smaller image.')
}
