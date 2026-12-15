import { useState, useEffect } from 'react';

const initialDraft = { drinkId: "", customerName: "", temperature: "Cold", sweetness: "50" };

function normalizeOrderDraft(draft) {
  return {
    drinkId: draft.drinkId.trim(),
    customerName: draft.customerName.trim(),
    temperature: draft.temperature,
    sweetness: draft.sweetness
  };
}

function validateOrderDraft(normalized) {
  const errors = {};
  if (!normalized.customerName) {
    errors.customerName = "Please enter customer name.";
  }
  if (!normalized.drinkId) {
    errors.drinkId = "Please select a beverage.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export default function OrderForm({ drinks, selectedDrinkId, onSubmit }) {
  const [draft, setDraft] = useState(initialDraft);
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    if (selectedDrinkId) {
      setDraft((current) => ({ ...current, drinkId: selectedDrinkId, temperature: "Cold" }));
    }
  }, [selectedDrinkId]);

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

    setPhase("submitting");
    try {
      await onSubmit(normalized);
      setDraft(initialDraft);
      setErrors({});
      setPhase("success");
    } catch (error) {
      setErrors(error.fields ?? {});
      setPhase("failure");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="customer-name">Customer of that beverage</label>
        <input
          id="customer-name"
          name="customerName"
          type="text"
          value={draft.customerName}
          onChange={updateField}
          placeholder="Enter your name"
          required
        />
        {errors.customerName && <p className="field-error">{errors.customerName}</p>}
      </div>

      <div className="field">
        <label htmlFor="drink">Beverage</label>
        <select
          id="drink"
          name="drinkId"
          value={draft.drinkId}
          onChange={updateField}
          required
        >
          <option value="">Select the beverage</option>
          {drinks.map((drink) => (
            <option key={drink.id} value={drink.id}>
              {drink.name} (Hot {drink.hotPrice} / Cold {drink.price} Baht)
            </option>
          ))}
        </select>
        {errors.drinkId && <p className="field-error">{errors.drinkId}</p>}
      </div>

      <fieldset>
        <legend>Type</legend>
        <label>
          <input
            type="radio"
            name="temperature"
            value="Hot"
            checked={draft.temperature === "Hot"}
            onChange={updateField}
          />
          Hot (-5 Baht)
        </label>
        <label>
          <input
            type="radio"
            name="temperature"
            value="Cold"
            checked={draft.temperature === "Cold"}
            onChange={updateField}
          />
          Cold
        </label>
      </fieldset>

      <fieldset>
        <legend>Sweet Level</legend>
        <label>
          <input
            type="radio"
            name="sweetness"
            value="0"
            checked={draft.sweetness === "0"}
            onChange={updateField}
          />
          Not Sweet (0%)
        </label>
        <label>
          <input
            type="radio"
            name="sweetness"
            value="50"
            checked={draft.sweetness === "50"}
            onChange={updateField}
          />
          Mild Sweet (50%)
        </label>
        <label>
          <input
            type="radio"
            name="sweetness"
            value="100"
            checked={draft.sweetness === "100"}
            onChange={updateField}
          />
          Sweet (100%)
        </label>
      </fieldset>

      <button type="submit" disabled={phase === "submitting"}>
        {phase === "submitting" ? "Ordering..." : "Order Now"}
      </button>

      {phase === "success" && (
        <p className="order-status" aria-live="polite">
          ✅ Order placed successfully!
        </p>
      )}
    </form>
  );
}
