// The start animation in one second, before the sign-up page and the public home page. It plays once in
// a visit. The page never waits for it for long: it opens at once when the clip is slow or cannot play,
// and for people who ask for less motion. Load it in <head>, so the page does not flash first.
(function () {
  "use strict";
  var SEEN = "kalki.splash.v1"; // shared with runtime.js, so the long version does not follow this one
  var here = document.currentScript.src;
  var root = document.documentElement;
  var seen = false;
  try { seen = Boolean(sessionStorage.getItem(SEEN)); sessionStorage.setItem(SEEN, "1"); } catch (_) {}
  // The home pages are on other addresses, so their Sign up link says that the animation has played.
  if (location.hash === "#seen") {
    seen = true;
    history.replaceState(null, "", location.pathname + location.search);
  }
  if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var dark = matchMedia("(prefers-color-scheme: dark)").matches;
  var cover = document.createElement("div");
  var video = document.createElement("video");
  cover.id = "kalki-quick";
  cover.setAttribute("aria-hidden", "true");
  cover.style.cssText = "position:fixed;inset:0;z-index:9999;transition:opacity .15s;background:" + (dark ? "#000000" : "#f9f8f2");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.style.cssText = "display:block;width:100%;height:100%;object-fit:contain";
  cover.append(video);

  var timer = setTimeout(done, 1200); // the longest wait for the first frame
  function done() {
    clearTimeout(timer);
    video.onplaying = video.onended = video.onerror = null;
    removeEventListener("pointerdown", done, true);
    removeEventListener("keydown", done, true);
    cover.style.pointerEvents = "none";
    cover.style.opacity = "0";
    setTimeout(function () { cover.remove(); }, 160);
  }
  video.onplaying = function () { clearTimeout(timer); timer = setTimeout(done, 1300); };
  video.onended = video.onerror = done;
  addEventListener("pointerdown", done, true);
  addEventListener("keydown", done, true);
  video.src = new URL(dark ? "quick-oled.mp4" : "quick-light.mp4", here).href;
  root.append(cover);
  var started = video.play();
  if (started) started.catch(done);
})();
