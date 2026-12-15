import { useState } from 'react';

const initialDraft = { drink: "", customerName: "", sweetness: "" };

export default function OrderForm({ onSubmit }) {
  const [draft, setDraft] = useState(initialDraft);
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("idle");

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const normalized = normalizeOrderDraft(draft);
    const result = validateOrderDraft(normalized);

    if (!result.valid) {
      setErrors(result.errors);
      setPhase("invalid");
      return;
    }

    setPhase("Submitting");
    try {
      const created = await onSubmit(normalized);
      setDraft(initialDraft);
      setErrors({});
      setPhase("Success");
    } catch (error) {
      setErrors(error.fields ?? {});
      setPhase("Failure");
    }
  }

  // JSX <form> goes here next
}
