/**
 * Shared by the player (a client component) and the page's structured data (rendered on the
 * server). It lives here, outside any "use client" file, because a value exported from a client
 * file reaches the server as a reference, not as its text: the video's addresses in the
 * structured data came out broken that way.
 *
 * Change the folder when the video changes, so browsers and the CDN fetch the new files.
 */
export const INTRO_VIDEO_BASE = "/videos/zegendia/v1";

/** When the current video was published. Google asks for the date with time and time zone. */
export const INTRO_VIDEO_UPLOADED = "2026-12-09T13:00:00-06:00";
