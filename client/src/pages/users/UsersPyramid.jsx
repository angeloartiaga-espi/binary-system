import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchPyramidUsers } from "../../features/users/pyramidUsersSlice";
import { deleteUser } from "../../features/users/usersSlice";

import StatusBadge from "../../components/StatusBadge";
import ConfirmDialog from "../../components/ConfirmDialog";
import UserFormModal from "./UserFormModal";
import UserAvatar from "../../components/UserAvatar";

export default function UsersPyramid() {
  const dispatch = useDispatch();

  // Separate Redux state for the pyramid
  const {
    list: pyramidList,
    status: pyramidStatus,
    error: pyramidError,
  } = useSelector((state) => state.pyramidUsers);

  // Search
  const [search, setSearch] = useState("");

  // undefined = closed
  // null = add mode
  // user object = edit mode
  const [formModalUser, setFormModalUser] = useState(undefined);

  // Deactivation
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch pyramid users with search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchPyramidUsers({ search }));
    }, 300);

    return () => clearTimeout(timer);
  }, [dispatch, search]);

  // Refresh pyramid
  const refresh = () => {
    dispatch(fetchPyramidUsers({ search }));
  };

  // Oldest registered user first
  const sortedUsers = useMemo(() => {
    return [...pyramidList].sort((a, b) => {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
  }, [pyramidList]);

  // Build pyramid rows: 1, 2, 3, 4...
  const pyramidRows = useMemo(() => {
    const rows = [];
    let index = 0;
    let rowSize = 1;

    while (index < sortedUsers.length) {
      rows.push(sortedUsers.slice(index, index + rowSize));
      index += rowSize;
      rowSize++;
    }

    return rows;
  }, [sortedUsers]);

  // Confirm user deactivation
  const handleConfirmDelete = async () => {
    if (!userToDelete) return;

    setDeleting(true);

    try {
      const result = await dispatch(deleteUser(userToDelete.id));

      if (deleteUser.fulfilled.match(result)) {
        setUserToDelete(null);
        refresh();
      }
    } finally {
      setDeleting(false);
    }
  };

  const isLoading = pyramidStatus === "loading";

  return (
    <div className="w-full space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">
            Organizational Users Pyramid
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View all registered users in organizational pyramid format.
          </p>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={isLoading}
          className="rounded-md bg-brand-dark px-4 py-2 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          <i className="fa-solid fa-rotate-right mr-2" />
          Refresh
        </button>
      </div>

      {/* Search and Total */}
      <div className="flex flex-col gap-3 rounded-lg border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 outline-none focus:border-brand-dark"
          />

          {isLoading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-brand-dark" />
            </div>
          )}
        </div>

        <p className="text-sm text-gray-500">
          Total users:{" "}
          <span className="font-semibold text-brand-dark">
            {pyramidList.length}
          </span>
        </p>
      </div>

      {/* Loading */}
      {isLoading && pyramidList.length === 0 && (
        <div className="rounded-lg bg-white p-12 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-brand-dark" />

          <p className="mt-3 text-sm text-gray-500">
            Loading organizational pyramid...
          </p>
        </div>
      )}

      {/* Error */}
      {pyramidStatus === "failed" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <i className="fa-solid fa-circle-exclamation mr-2" />
          {pyramidError || "Failed to load users."}

          <button onClick={refresh} className="ml-2 font-semibold underline">
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {!isLoading && pyramidStatus !== "failed" && sortedUsers.length === 0 && (
        <div className="rounded-lg border bg-white p-12 text-center">
          <i className="fa-solid fa-users mb-3 text-4xl text-gray-300" />

          <h3 className="font-semibold text-gray-700">No users found</h3>

          <p className="mt-1 text-sm text-gray-500">
            No users match your search.
          </p>
        </div>
      )}

      {/* Pyramid */}
      {sortedUsers.length > 0 && (
        <div className="overflow-x-auto rounded-lg border bg-gray-50 p-4 sm:p-6">
          <div className="flex min-w-max flex-col items-center gap-5 py-4">
            {pyramidRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="flex items-stretch justify-center gap-3 sm:gap-5"
              >
                {row.map((user) => {
                  const roles = user.roles || [];

                  return (
                    <div
                      key={user.id}
                      className="w-64 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:w-72"
                    >
                      <div className="space-y-3 p-4">
                        {/* Avatar and Name */}
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-3">
                            <UserAvatar user={user} />
                          </div>

                          <h3 className="text-sm font-bold text-gray-800">
                            {user.firstName}{" "}
                            {user.middleName ? `${user.middleName} ` : ""}
                            {user.lastName}
                          </h3>

                          <p className="mt-1 break-all text-xs text-gray-500">
                            {user.email}
                          </p>
                        </div>

                        {/* Roles */}
                        <div className="border-t pt-3">
                          <p className="mb-2 text-center text-xs font-semibold uppercase text-gray-400">
                            Assigned Roles
                          </p>

                          <div className="flex flex-wrap justify-center gap-1.5">
                            {roles.length > 0 ? (
                              roles.map((item) => (
                                <span
                                  key={item.id}
                                  className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                                >
                                  {item.role?.name || "Unknown Role"}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-gray-400">
                                No Role Assigned
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Membership */}
                        <div className="flex items-center justify-between border-t pt-3">
                          <span className="text-xs text-gray-500">
                            Membership
                          </span>

                          <StatusBadge status={user.membershipStatus} />
                        </div>

                        {/* Account Status */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            Account Status
                          </span>

                          {user.isActive ? (
                            <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                              Active
                            </span>
                          ) : (
                            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
                              Inactive
                            </span>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 border-t pt-3">
                          <button
                            type="button"
                            onClick={() => setFormModalUser(user)}
                            className="flex-1 rounded-md border border-brand-dark px-3 py-2 text-xs font-semibold text-brand-dark transition hover:bg-brand-dark hover:text-white"
                          >
                            <i className="fa-solid fa-pen-to-square mr-1" />
                            Edit
                          </button>

                          {user.isActive && (
                            <button
                              type="button"
                              onClick={() => setUserToDelete(user)}
                              className="flex-1 rounded-md border border-red-300 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                            >
                              <i className="fa-solid fa-user-slash mr-1" />
                              Deactivate
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Refreshing indicator */}
      {isLoading && pyramidList.length > 0 && (
        <p className="text-center text-xs text-gray-500">
          <i className="fa-solid fa-spinner fa-spin mr-2" />
          Updating pyramid...
        </p>
      )}

      {/* User Form Modal */}
      {formModalUser !== undefined && (
        <UserFormModal
          existingUser={formModalUser}
          onClose={() => setFormModalUser(undefined)}
          onSaved={() => {
            setFormModalUser(undefined);
            refresh();
          }}
        />
      )}

      {/* Deactivate Confirmation */}
      {userToDelete && (
        <ConfirmDialog
          title="Deactivate user"
          message={`Are you sure you want to deactivate ${userToDelete.firstName} ${userToDelete.lastName}? This can be undone later by an admin.`}
          confirmLabel="Deactivate"
          onConfirm={handleConfirmDelete}
          onCancel={() => setUserToDelete(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
