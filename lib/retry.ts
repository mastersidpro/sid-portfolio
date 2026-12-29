export function retryMessage(response: Response) {
  const seconds = Number(response.headers.get("Retry-After"));
  if (!Number.isSafeInteger(seconds) || seconds < 1)
    return "Please try again later.";
  if (seconds >= 3600) {
    const hours = Math.ceil(seconds / 3600);
    return `Please try again in ${hours} hour${hours === 1 ? "" : "s"}.`;
  }
  const minutes = Math.ceil(seconds / 60);
  const duration =
    seconds < 60
      ? `${seconds} second${seconds === 1 ? "" : "s"}`
      : `${minutes} minute${minutes === 1 ? "" : "s"}`;
  return `Please try again in ${duration}.`;
}
