export const createImageUrl = (filePath) => {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  if (!backendUrl || !filePath) {
    // Return a path to a placeholder image in your /public folder
    return "/placeholder-image.png";
  }

  // Step 1: Replace all backslashes with forward slashes for URL compatibility.
  let urlFriendlyPath = filePath.replace(/\\/g, '/');

  // Step 2: NEW - Remove any leading slashes from the path.
  // This is the crucial fix that prevents the '...images//...' error.
  if (urlFriendlyPath.startsWith('/')) {
    urlFriendlyPath = urlFriendlyPath.substring(1);
  }
  
  // Step 3: Construct the final URL.
  return `${backendUrl}/api/images/${urlFriendlyPath}`;
};