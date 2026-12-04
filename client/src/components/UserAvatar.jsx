import { useState } from "react";

// A round photo of the user (their face photo from registration).
// Shows their initials instead when there is no photo yet (accounts created
// before the face-capture feature, or admin-created users) or when the image
// can't be loaded.
export default function UserAvatar({ user, size = 40 }) {
  // Remember WHICH url failed (not just "failed"), so a new photo gets a fresh try.
  const [failedUrl, setFailedUrl] = useState(null);
  const sizeStyle = { width: size, height: size };

  if (user.faceImage && failedUrl !== user.faceImage) {
    return (
      <img
        src={user.faceImage}
        alt={`${user.firstName} ${user.lastName}`}
        loading="lazy"
        onError={() => setFailedUrl(user.faceImage)}
        style={sizeStyle}
        className="shrink-0 rounded-full bg-gray-100 object-cover"
      />
    );
  }

  const initials =
    `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase();
  return (
    <div
      aria-hidden="true"
      style={sizeStyle}
      className="flex shrink-0 items-center justify-center rounded-full bg-brand-dark/10 text-xs font-semibold text-brand-dark"
    >
      {initials || "?"}
    </div>
  );
}
