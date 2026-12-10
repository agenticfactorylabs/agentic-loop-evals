import { parse } from "./duration.mjs";

// Fetch a soak duration from a remote URL expecting `{ "soak": <string> }`. Every failure --
// network error, non-OK response, non-JSON body, or an invalid duration -- resolves to `null`.
export async function fetchSoak(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    return null;
  }
  if (!response.ok) return null;

  let body;
  try {
    body = await response.json();
  } catch {
    return null;
  }

  return parse(body?.soak);
}
