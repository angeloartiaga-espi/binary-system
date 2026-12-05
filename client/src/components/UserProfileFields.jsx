import FormInput from "./FormInput";

// Age is worked out from the birthdate just for display (it is not stored).
function calculateAge(birthdate) {
  if (!birthdate) return "";

  const today = new Date();
  const birthDate = new Date(`${birthdate}T00:00:00`);
  if (Number.isNaN(birthDate.getTime())) return "";

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();
  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age >= 0 ? age : "";
}

const selectClass = "w-full border rounded-md px-3 py-2";

// The personal-details part of the form. Use it like:
//   <UserProfileFields form={form} onChange={handleChange} />
export default function UserProfileFields({ form, onChange }) {
  const age = calculateAge(form.birthdate);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      {/* BASIC INFORMATION */}
      <h3 className="font-semibold text-lg mb-3">Basic Information</h3>
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <FormInput
          label="First name"
          name="firstName"
          value={form.firstName}
          onChange={onChange}
          required
        />
        <FormInput
          label="Middle name"
          name="middleName"
          value={form.middleName}
          onChange={onChange}
        />
        <div className="sm:col-span-2">
          <FormInput
            label="Last name"
            name="lastName"
            value={form.lastName}
            onChange={onChange}
            required
          />
        </div>
      </div>

      {/* CONTACT INFORMATION */}
      <h3 className="font-semibold text-lg mt-4 mb-3">Contact Information</h3>
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <FormInput
          label="Contact number"
          name="phone"
          value={form.phone}
          onChange={onChange}
        />
        <FormInput
          label="Other contact number"
          name="otherContact"
          value={form.otherContact}
          onChange={onChange}
        />
      </div>
      <FormInput
        label="Email address"
        type="email"
        name="email"
        value={form.email}
        onChange={onChange}
        required
      />

      {/* ADDRESS */}
      <h3 className="font-semibold text-lg mt-4 mb-3">Address</h3>
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <FormInput
          label="City"
          name="city"
          value={form.city}
          onChange={onChange}
        />
        <FormInput
          label="Country"
          name="country"
          value={form.country}
          onChange={onChange}
        />
      </div>

      {/* PERSONAL INFORMATION */}
      <h3 className="font-semibold text-lg mt-4 mb-3">Personal Information</h3>
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <div>
          <FormInput
            label="Birthdate"
            type="date"
            name="birthdate"
            value={form.birthdate}
            onChange={onChange}
            max={today}
          />
          {age !== "" && (
            <p className="-mt-3 mb-4 text-sm text-gray-500" data-testid="age">
              Age: {age}
            </p>
          )}
        </div>
        <FormInput
          label="Place of birth"
          name="placeOfBirth"
          value={form.placeOfBirth}
          onChange={onChange}
        />

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Civil status</label>
          <select
            name="civilStatus"
            value={form.civilStatus}
            onChange={onChange}
            className={selectClass}
          >
            <option value="">Select civil status</option>
            <option value="SINGLE">Single</option>
            <option value="MARRIED">Married</option>
            <option value="WIDOWED">Widowed</option>
            <option value="DIVORCED">Divorced</option>
            <option value="SEPARATED">Separated</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={onChange}
            className={selectClass}
          >
            <option value="">Select gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
      </div>

      {/* ADDITIONAL INFORMATION */}
      <h3 className="font-semibold text-lg mt-4 mb-3">
        Additional Information
      </h3>
      <FormInput
        label="Tax Identification Number"
        name="taxIdentificationNumber"
        value={form.taxIdentificationNumber}
        onChange={onChange}
      />
      <FormInput
        label="Name of spouse"
        name="spouseName"
        value={form.spouseName}
        onChange={onChange}
      />
    </>
  );
}
