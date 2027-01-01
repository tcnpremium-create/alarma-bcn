// Explicit local review mode. It is never a signal to publish or deploy.
export const IS_PRIVATE_REVIEW = import.meta.env?.VITE_PRIVATE_REVIEW === '1';
export const IS_REVIEW_FILE = import.meta.env?.VITE_REVIEW_FILE === '1';

export function installPrivateReviewGuards() {
  if (!IS_PRIVATE_REVIEW || typeof document === 'undefined') return;
  document.documentElement.dataset.privateReview = 'true';
  // A review can exercise navigation and fields without sending real leads.
  document.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    window.dispatchEvent(new CustomEvent('private-review-submit-blocked'));
  }, true);
}
