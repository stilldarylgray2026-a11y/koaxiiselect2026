const header = document.querySelector("[data-header]");
const headerSentinel = document.querySelector("[data-header-sentinel]");
const revealItems = document.querySelectorAll(".reveal");
const rsvpSection = document.querySelector("#rsvp");
const mobileRsvp = document.querySelector("[data-mobile-rsvp]");
const closedOverlay = document.querySelector("[data-rsvp-closed-overlay]");
const dismissClosure = document.querySelector("[data-rsvp-closed-dismiss]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (header && headerSentinel && "IntersectionObserver" in window) {
  const headerObserver = new IntersectionObserver(([entry]) => {
    header.classList.toggle("is-scrolled", !entry.isIntersecting);
  });
  headerObserver.observe(headerSentinel);
}

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8%", threshold: 0.12 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (closedOverlay && dismissClosure) {
  const previousFocus = document.activeElement;
  document.body.classList.add("rsvp-notice-open");
  dismissClosure.focus({ preventScroll: true });

  const dismiss = () => {
    closedOverlay.hidden = true;
    document.body.classList.remove("rsvp-notice-open");
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  };

  dismissClosure.addEventListener("click", () => {
    dismiss();
    document.querySelector("#details")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start"
    });
  });

  document.addEventListener("keydown", (event) => {
    if (closedOverlay.hidden) return;
    if (event.key === "Escape") dismiss();
    if (event.key === "Tab") {
      event.preventDefault();
      dismissClosure.focus();
    }
  });
}

if (rsvpSection && mobileRsvp && "IntersectionObserver" in window) {
  const rsvpObserver = new IntersectionObserver(
    ([entry]) => mobileRsvp.classList.toggle("is-hidden", entry.isIntersecting),
    { threshold: 0.08 }
  );
  rsvpObserver.observe(rsvpSection);
}

if (window.location.hash === "#rsvp" && rsvpSection) {
  window.addEventListener("load", () => {
    if (closedOverlay?.hidden) rsvpSection.scrollIntoView({ block: "start" });
  }, { once: true });
}
