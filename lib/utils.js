// Helper function to strip HTML tags for JSON-LD
export function stripHtmlAndClean(text) {
  if (!text) return "";
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

// Helper function to get image URL for JSON-LD
export function getImageUrl(newsItem) {
  const baseUrl = process.env.NEXT_PUBLIC_DOMAIN_URL;

  if (newsItem.imageUploaded) {
    return newsItem.imageUploaded.startsWith("http")
      ? newsItem.imageUploaded
      : `${baseUrl}${newsItem.imageUploaded.startsWith("/") ? "" : "/"}${
          newsItem.imageUploaded
        }`;
  }

  if (newsItem.images?.[0]) {
    const imagePath = newsItem.images[0];
    return imagePath.startsWith("http")
      ? imagePath
      : `${baseUrl}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
  }

  return `${baseUrl}/static/images/banners/cultura-cardedeu-banner-0.jpeg`;
}