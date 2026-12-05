import { useState } from "react";
import { useDispatch } from "react-redux";
import FaceCapture from "../../components/FaceCapture";
import FormInput from "../../components/FormInput";
import Modal from "../../components/Modal";
import PrivacyNotice from "../../components/PrivacyNotice";
import ReferralCodeField from "../../components/ReferralCodeField";
import UserPhotos from "../../components/UserPhotos";
import UserProfileFields from "../../components/UserProfileFields";
import { createUser, updateUser } from "../../features/users/usersSlice";

const MEMBERSHIP_OPTIONS = ["BRONZE", "SILVER", "GOLD", "PLATINUM"];
const MAX_FILE_BYTES = 5 * 1024 * 1024; // the server rejects files bigger than 5MB

const emptyForm = {
  firstName: "",
  middleName: "",
  lastName: "",
  phone: "",
  otherContact: "",
  email: "",
  city: "",
  country: "",
  birthdate: "",
  placeOfBirth: "",
  civilStatus: "",
  gender: "",
  taxIdentificationNumber: "",
  spouseName: "",
  referrerCode: "",
  password: "",
  confirmPassword: "",
  membershipStatus: "BRONZE",
};

// Turns a user from the server into form values (null becomes "").
function formFromUser(user) {
  return {
    firstName: user.firstName ?? "",
    middleName: user.middleName ?? "",
    lastName: user.lastName ?? "",
    phone: user.phone ?? "",
    otherContact: user.otherContact ?? "",
    email: user.email ?? "",
    city: user.city ?? "",
    country: user.country ?? "",
    // the server sends "1990-05-17T00:00:00.000Z"; <input type="date"> wants "1990-05-17"
    birthdate: user.birthdate ? String(user.birthdate).slice(0, 10) : "",
    placeOfBirth: user.placeOfBirth ?? "",
    civilStatus: user.civilStatus ?? "",
    gender: user.gender ?? "",
    taxIdentificationNumber: user.taxIdentificationNumber ?? "",
    spouseName: user.spouseName ?? "",
    referrerCode: user.referrerCode ?? "",
    password: "",
    confirmPassword: "",
    membershipStatus: user.membershipStatus,
  };
}

// existingUser is null when adding, or a user object when editing.
export default function UserFormModal({ existingUser, onClose, onSaved }) {
  const dispatch = useDispatch();
  const isEdit = Boolean(existingUser);

  const [form, setForm] = useState(() =>
    existingUser ? formFromUser(existingUser) : { ...emptyForm },
  );

  // Only used when ADDING a user (same as the registration page).
  const [idImage, setIdImage] = useState(null);
  const [faceImage, setFaceImage] = useState(null);
  const [agreed, setAgreed] = useState(false);

  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) =>
    setForm((previous) => ({ ...previous, [e.target.name]: e.target.value }));

  const handleIdChange = (e) => {
    const file = e.target.files?.[0] || null;

    if (file && file.size > MAX_FILE_BYTES) {
      setError("The ID file must be 5MB or smaller.");
      e.target.value = ""; // clear the picked file
      setIdImage(null);
      return;
    }

    setError(null);
    setIdImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!isEdit) {
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (!agreed) {
        setError(
          "Please confirm that the person agrees to the Privacy Notice.",
        );
        return;
      }
    }

    setSaving(true);

    let action;

    if (isEdit) {
      // Editing sends plain data. Photos and the referral code can't be changed here.
      const payload = { ...form };
      delete payload.confirmPassword;
      delete payload.referrerCode;
      if (!payload.password) delete payload.password; // don't overwrite with a blank password

      action = await dispatch(updateUser({ id: existingUser.id, payload }));
    } else {
      // Adding uses FormData, because it can carry the photos (like registration).
      const data = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key === "confirmPassword") return; // only used to double-check the password
        data.append(key, value);
      });

      data.append("privacyConsent", "true");
      if (idImage) data.append("idImage", idImage);
      if (faceImage) data.append("faceImage", faceImage);

      action = await dispatch(createUser(data));
    }

    setSaving(false);

    if (action.error) {
      setError(action.payload || "Something went wrong");
    } else {
      onSaved();
    }
  };

  return (
    <Modal title={isEdit ? "Edit user" : "Add new user"} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {/* The form scrolls on its own, so the buttons below always stay visible. */}
        <div className="max-h-[70vh] overflow-y-auto pr-1">
          {/* Editing: the photos this person submitted (read-only) */}
          {isEdit && <UserPhotos user={existingUser} />}

          <UserProfileFields form={form} onChange={handleChange} />

          {/* REFERRAL */}
          <h3 className="font-semibold text-lg mt-4 mb-3">Referral</h3>
          {isEdit ? (
            <p className="mb-4 text-sm text-gray-600">
              Referral code used:{" "}
              <span className="font-medium">
                {existingUser.referrerCode || "none"}
              </span>{" "}
              <span className="text-gray-400">(can't be changed here)</span>
            </p>
          ) : (
            <ReferralCodeField
              value={form.referrerCode}
              onChange={handleChange}
            />
          )}

          {/* ACCOUNT SECURITY */}
          <h3 className="font-semibold text-lg mt-4 mb-3">Account Security</h3>
          <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
            <FormInput
              label={
                isEdit
                  ? "New password (leave blank to keep current)"
                  : "Password"
              }
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required={!isEdit}
            />
            {!isEdit && (
              <FormInput
                label="Confirm password"
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Membership status
            </label>
            <select
              name="membershipStatus"
              value={form.membershipStatus}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2"
            >
              {MEMBERSHIP_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* ADDING ONLY: ID upload, face photo, and consent (same as registration) */}
          {!isEdit && (
            <>
              <h3 className="font-semibold text-lg mt-4 mb-3">Photos</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Upload ID image (optional)
                </label>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={handleIdChange}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Accepted formats: JPG, JPEG, PNG, PDF (up to 5MB)
                </p>
              </div>

              <div className="mb-4">
                <p className="block text-sm font-medium mb-1">
                  Face photo (optional)
                </p>
                <FaceCapture disabled={saving} onChange={setFaceImage} />
              </div>

              <h3 className="font-semibold text-lg mt-4 mb-3">Privacy</h3>
              <div className="mb-3">
                <PrivacyNotice />
              </div>
              <label className="flex items-start gap-2 mb-4 text-sm">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1"
                />
                <span>
                  The person has read the Privacy Notice and agrees to it,
                  including the collection of their photos.
                </span>
              </label>
            </>
          )}
        </div>

        <div className="mt-3 border-t pt-3">
          {error && <p className="text-red-600 mb-3 text-sm">{error}</p>}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || (!isEdit && !agreed)}
              className="flex-1 bg-brand-gold text-brand-dark font-semibold py-2 rounded-md disabled:opacity-50"
            >
              {saving ? "Saving..." : isEdit ? "Save changes" : "Create user"}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
