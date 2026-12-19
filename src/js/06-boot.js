(() => {
  try {
    window.Route.boot();
  } catch (error) {
    /* A failure in the router must not leave every slide hidden. */
    if (window.Deck) window.Deck.go(0);
  }
})();
