const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#004369] focus:ring-1 focus:ring-[#004369]";

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        className={inputClass}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        step={type === "number" ? "0.01" : undefined}
        min={type === "number" ? "0" : undefined}
      />
    </div>
  );
}

export default function AcknowledgementReceiptForm({
  receipt,
  setReceipt,
  onSave,
  saving,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setReceipt((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePaymentChange = (index, value) => {
    setReceipt((previous) => ({
      ...previous,
      paymentFor: previous.paymentFor.map((item, itemIndex) =>
        itemIndex === index ? { description: value } : item,
      ),
    }));
  };

  const addPayment = () => {
    setReceipt((previous) => ({
      ...previous,
      paymentFor: [...previous.paymentFor, { description: "" }],
    }));
  };

  const removePayment = (index) => {
    setReceipt((previous) => ({
      ...previous,
      paymentFor:
        previous.paymentFor.length > 1
          ? previous.paymentFor.filter((_, i) => i !== index)
          : [{ description: "" }],
    }));
  };

  return (
    <form onSubmit={onSave} className="space-y-6">
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Transaction Information
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Transaction Type <span className="text-red-500">*</span>
            </label>
            <select
              name="transactionType"
              value={receipt.transactionType}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select transaction type</option>
              <option value="Reservation Payment">Reservation Payment</option>
              <option value="Down Payment">Down Payment</option>
              <option value="Partial Payment">Partial Payment</option>
              <option value="Full Payment">Full Payment</option>
              <option value="Other Payment">Other Payment</option>
            </select>
          </div>

          <FormField
            label="Paid By"
            name="paidBy"
            value={receipt.paidBy}
            onChange={handleChange}
            required
          />

          <FormField
            label="Paid By ID Number"
            name="paidByIDNumber"
            value={receipt.paidByIDNumber}
            onChange={handleChange}
            required
          />

          <FormField
            label="Received By"
            name="receivedBy"
            value={receipt.receivedBy}
            onChange={handleChange}
            required
          />

          <FormField
            label="Received By ID Number"
            name="receivedByIDNumber"
            value={receipt.receivedByIDNumber}
            onChange={handleChange}
            required
          />

          <FormField
            label="Amount Received (PHP)"
            name="amount"
            type="number"
            value={receipt.amount}
            onChange={handleChange}
            required
          />

          <FormField
            label="Total Contract Price (PHP)"
            name="totalContractPrice"
            type="number"
            value={receipt.totalContractPrice}
            onChange={handleChange}
            required
          />

          <FormField
            label="Date Paid"
            name="paidDate"
            type="date"
            value={receipt.paidDate}
            onChange={handleChange}
            required
          />

          <FormField
            label="Paid Location"
            name="paidLocation"
            value={receipt.paidLocation}
            onChange={handleChange}
            required
          />
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#004369]">
              Payment Description
            </h2>
            <p className="text-xs text-gray-500">
              Add one or more descriptions for this payment.
            </p>
          </div>

          <button
            type="button"
            onClick={addPayment}
            className="rounded-lg bg-[#004369] px-3 py-2 text-sm font-medium text-white hover:bg-[#00334f]"
          >
            + Add Description
          </button>
        </div>

        <div className="space-y-3">
          {receipt.paymentFor.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                className={inputClass}
                value={item.description}
                onChange={(event) =>
                  handlePaymentChange(index, event.target.value)
                }
                placeholder={`Payment description ${index + 1}`}
                required
              />

              <button
                type="button"
                onClick={() => removePayment(index)}
                className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                title="Remove description"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Witness Information
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Witness 1"
            name="witnessOne"
            value={receipt.witnessOne}
            onChange={handleChange}
          />

          <FormField
            label="Witness 2"
            name="witnessTwo"
            value={receipt.witnessTwo}
            onChange={handleChange}
          />
        </div>
      </section>

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-lg bg-[#004369] px-5 py-3 font-semibold text-white hover:bg-[#00334f] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? "Saving Receipt..." : "Save Acknowledgement Receipt"}
      </button>
    </form>
  );
}
