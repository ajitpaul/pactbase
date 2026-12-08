# Form field contract

Field renders a native label associated with the supplied id. Input preserves native input attributes and semantics. When a validation error is present, Field exposes a message with the id formed by appending -error to the field id.

Consumers must supply the matching input id, aria-invalid and aria-describedby when validation fails. Field does not automatically inject attributes into its children. The static rendering test checks the association; browser validation and React Hook Form integration are follow-up work.
