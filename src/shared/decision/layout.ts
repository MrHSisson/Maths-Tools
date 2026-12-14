/**
 * The height of the main working area (picture + question + steps) on a big screen. The page is quiet now: the site header and one slim sticky bar sit above the
 * question container, so the container (this plus its own 2rem of inside padding) is as tall as the window less the header (4.25rem), the bar (3.6rem) and the
 * gaps around it: the whole working area, step controls included, is on screen with no scrolling. (A window shorter than about 660px keeps a 430px minimum and scrolls.)
 */
export const STAGE_H = "max(430px, calc(100dvh - 11.75rem))";

