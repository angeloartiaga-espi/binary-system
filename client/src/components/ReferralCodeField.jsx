import { useEffect, useState } from "react";
import api from "../app/axios";
import FormInput from "./FormInput";

// Referral code input that checks the code with the server as you type.
// It uses the same public endpoint as the registration page.
export default function ReferralCodeField({ value, onChange }) {
  // The result of the last finished check: { code, referrer, error }
  const [result, setResult] = useState(null);
  const code = value.trim();

  useEffect(() => {
    if (!code) return undefined;

    const controller = new AbortController();

    // Wait until the person stops typing for half a second.
    const timer = setTimeout(async () => {
      try {
        const response = await api.get(
          `/auth/referrer/${encodeURIComponent(code)}`,
          {
            signal: controller.signal,
          },
        );
        setResult({ code, referrer: response.data.data, error: "" });
      } catch (err) {
        if (controller.signal.aborted) return;
        setResult({
          code,
          referrer: null,
          error:
            err.response?.data?.message || "Unable to validate referral code",
        });
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [code]);

  // Only trust a result if it belongs to what is typed right now.
  const finished = result && result.code === code ? result : null;
  const checking = Boolean(code) && !finished;

  return (
    <div className="mb-4">
      <FormInput
        label="Referral code (optional)"
        name="referrerCode"
        value={value}
        onChange={onChange}
        placeholder="Enter referral code"
      />

      {checking && (
        <p className="mt-1 text-sm text-gray-500">Checking referral code...</p>
      )}
      {finished?.referrer && (
        <p className="mt-1 text-sm text-green-600">
          ✓ Referred by: {finished.referrer.name}
        </p>
      )}
      {finished && !finished.referrer && (
        <p className="mt-1 text-sm text-red-600">✕ {finished.error}</p>
      )}
    </div>
  );
}
