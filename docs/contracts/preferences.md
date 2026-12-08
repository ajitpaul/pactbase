# Preference toggle contract

Provider: starter application. Consumer: keyboard and pointer users.

The toggle exposes the accessible name Compact layout, starts unpressed, receives keyboard focus and toggles aria-pressed on Space or Enter. It must remain a non-submitting button. The executable browser check is e2e/preferences.spec.ts.

Disabled button markup is covered by the existing unit test; browser disabled behavior and form submission checks require a dedicated fixture and remain pending. These tests are local Playwright checks, not yet UI Pact protocol verification.
