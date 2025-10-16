export function validateImageUrl(url?: string | null): Promise<boolean> {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false);
      return false;
    }

    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}
