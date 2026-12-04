import { useState } from "react";

const isPdf = (url) => /\.pdf($|\?)/i.test(url);

function PhotoBox({ title, url, emptyText, alt }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const boxClass =
    "flex aspect-[4/3] items-center justify-center rounded-md border p-2 text-center text-xs";

  let content;
  if (!url) {
    content = (
      <div
        className={`${boxClass} border-dashed border-gray-300 bg-gray-50 text-gray-500`}
      >
        {emptyText}
      </div>
    );
  } else if (failedUrl === url) {
    content = (
      <div className={`${boxClass} border-gray-300 bg-gray-50 text-gray-500`}>
        Image could not be loaded
      </div>
    );
  } else if (isPdf(url)) {
    // A PDF can't be shown inside an <img>, so link to it instead.
    content = (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${boxClass} border-gray-300 bg-gray-50 text-sm font-medium text-brand-dark underline`}
      >
        Open PDF
      </a>
    );
  } else {
    content = (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title="Open full size"
      >
        <img
          src={url}
          alt={alt}
          loading="lazy"
          onError={() => setFailedUrl(url)}
          className="aspect-4/3 w-full rounded-md border border-gray-200 bg-gray-100 object-contain"
        />
      </a>
    );
  }

  return (
    <div className="flex-1">
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
        {title}
      </p>
      {content}
    </div>
  );
}

// Read-only: these photos are added by the person when they register.
export default function UserPhotos({ user }) {
  const name = `${user.firstName} ${user.lastName}`;
  return (
    <div className="mb-5" data-testid="user-photos">
      <div className="flex gap-3">
        <PhotoBox
          title="Face photo"
          url={user.faceImage}
          emptyText="No face photo on file"
          alt={`Face photo of ${name}`}
        />
        <PhotoBox
          title="Government ID"
          url={user.idImage}
          emptyText="No ID on file"
          alt={`Government ID of ${name}`}
        />
      </div>
      <p className="mt-2 text-xs text-gray-500">
        These photos are submitted by the user when they register and can't be
        changed here.
      </p>
    </div>
  );
}
