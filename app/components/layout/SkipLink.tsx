/**
 * Skip Link Component
 * - Accessibility feature for keyboard users
 * - Allows skipping navigation to main content
 */

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
    >
      Skip to main content
    </a>
  );
}
