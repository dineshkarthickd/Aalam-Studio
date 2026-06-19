export function getOptimizedCloudinaryUrl(url: string, width?: number, quality: string = 'auto') {
  if (!url || !url.includes('res.cloudinary.com')) return url;

  const parts = url.split('/upload/');
  if (parts.length !== 2) return url;

  // Don't add transformations twice if already present
  if (parts[1].includes('f_auto') || parts[1].includes('q_auto')) {
      return url;
  }

  const transforms = [];
  transforms.push('f_auto');
  transforms.push(`q_${quality}`);
  if (width) transforms.push(`c_limit,w_${width}`);

  return `${parts[0]}/upload/${transforms.join(',')}/${parts[1]}`;
}
