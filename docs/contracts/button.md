# Button behavior contract

Consumer: any feature using the shared Button. Provider: src/components/ui/button.tsx.

- A text label supplies an accessible name; icon-only consumers must supply an accessible name explicitly.
- Native keyboard activation and disabled semantics must be preserved.
- Default type is button, preventing accidental form submission.
- Focus must be visible in both color schemes.
- Consumer class overrides must not remove accessibility affordances.

Static rendering tests cover default type and disabled markup; browser interaction verification is pending.
