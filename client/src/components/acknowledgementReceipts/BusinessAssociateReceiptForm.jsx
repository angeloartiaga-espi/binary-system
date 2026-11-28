const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#004369] focus:ring-1 focus:ring-[#004369]";

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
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
        placeholder={placeholder}
        step={type === "number" ? "0.01" : undefined}
        min={type === "number" ? "0" : undefined}
      />
    </div>
  );
}

export default function BusinessAssociateReceiptForm({ receipt, setReceipt }) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setReceipt((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <div className="space-y-6">
      {/* BUSINESS ASSOCIATE INFORMATION */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Business Associate Information
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Receiver"
            name="receiver"
            value={receipt.receiver}
            onChange={handleChange}
            required
            placeholder="Enter business associate name"
          />

          <FormField
            label="Job Title"
            name="jobTitle"
            value={receipt.jobTitle}
            onChange={handleChange}
            placeholder="Enter job title"
          />
        </div>
      </section>

      {/* TRANSACTION INFORMATION */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Transaction Information
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Type of Transaction
            </label>

            <select
              name="transactionType"
              value={receipt.transactionType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Commission">Commission</option>
              <option value="Incentive">Incentive</option>
              <option value="Bonus">Bonus</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <FormField
            label="Amount Received (PHP)"
            name="amount"
            type="number"
            value={receipt.amount}
            onChange={handleChange}
            required
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Currency
            </label>

            <select
              name="currency"
              value={receipt.currency}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Philippine Currency">
                Philippine Currency (PHP)
              </option>
            </select>
          </div>
        </div>
      </section>

      {/* PAYMENT SOURCE */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Payment Source
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Received From"
            name="receivedFrom"
            value={receipt.receivedFrom}
            onChange={handleChange}
            required
            placeholder="Enter name of person"
          />

          <FormField
            label="Job Title"
            name="jobTitle2"
            value={receipt.jobTitle2}
            onChange={handleChange}
            placeholder="Enter job title"
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Transaction Reward
            </label>

            <select
              name="transactionReward"
              value={receipt.transactionReward}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Commission">Commission</option>
              <option value="Incentive">Incentive</option>
              <option value="Bonus">Bonus</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <FormField
            label="Payment Amount (PHP)"
            name="payment"
            type="number"
            value={receipt.payment}
            onChange={handleChange}
            required
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Type of Payment
            </label>

            <select
              name="typeOfPayment"
              value={receipt.typeOfPayment}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Down Payment">Down Payment</option>
              <option value="Partial Payment">Partial Payment</option>
              <option value="Full Payment">Full Payment</option>
              <option value="Reservation Payment">Reservation Payment</option>
              <option value="Other Payment">Other Payment</option>
            </select>
          </div>
        </div>
      </section>

      {/* CLIENT INFORMATION */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Client Information
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Client First Name"
            name="clientFirstName"
            value={receipt.clientFirstName}
            onChange={handleChange}
            required
          />

          <FormField
            label="Client Middle Name"
            name="clientMiddleName"
            value={receipt.clientMiddleName}
            onChange={handleChange}
          />

          <FormField
            label="Client Last Name"
            name="clientLastName"
            value={receipt.clientLastName}
            onChange={handleChange}
            required
          />

          <FormField
            label="Client Surname"
            name="clientSurname"
            value={receipt.clientSurname}
            onChange={handleChange}
            required
            placeholder="Example: TIRI"
          />
        </div>

        <p className="mt-3 text-xs text-gray-500">
          The client's full name and client surname will appear in bold
          uppercase letters in the PDF.
        </p>
      </section>

      {/* PROPERTY INFORMATION */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Property Information
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Product Type"
            name="productType"
            value={receipt.productType}
            onChange={handleChange}
            required
            placeholder="Example: House and Lot"
          />

          <FormField
            label="Lot Name / Number"
            name="lotName"
            value={receipt.lotName}
            onChange={handleChange}
            required
            placeholder="Example: LOT 2"
          />

          <div className="md:col-span-2">
            <FormField
              label="Product Location"
              name="productLocation"
              value={receipt.productLocation}
              onChange={handleChange}
              required
              placeholder="Example: Leonilla Hill, Baguio City"
            />
          </div>
        </div>
      </section>

      {/* RECEIPT DATE AND LOCATION */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#004369]">
          Receipt Details
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Date Received"
            name="receivedDate"
            type="date"
            value={receipt.receivedDate}
            onChange={handleChange}
          />

          <FormField
            label="Office / Receipt Location"
            name="officeLocation"
            value={receipt.officeLocation}
            onChange={handleChange}
            placeholder="Enter receipt location"
          />
        </div>
      </section>

      {/* WITNESSES */}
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

      <p className="text-center text-sm text-gray-500">
        Your Business Associate receipt preview updates automatically. Download
        the PDF when ready.
      </p>
    </div>
  );
}
