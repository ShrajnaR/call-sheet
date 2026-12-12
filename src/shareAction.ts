export type ShareResult = "shared" | "copied" | "cancelled" | "manual";

export async function shareLink(
  url: string,
  title: string,
  text: string,
): Promise<ShareResult> {
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    window.prompt("Copy this link", url);
    return "manual";
  }
}