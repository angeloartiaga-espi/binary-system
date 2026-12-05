import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser } from "../../features/users/usersSlice";
import StatusBadge from "../../components/StatusBadge";
import ConfirmDialog from "../../components/ConfirmDialog";
import UserFormModal from "./UserFormModal";
import UserAvatar from "../../components/UserAvatar";

export default function UsersPyramid() {
  const dispatch = useDispatch();

  const { list, page, totalPages, status } = useSelector(
    (state) => state.users,
  );

  const [search, setSearch] = useState("");
  const [formModalUser, setFormModalUser] = useState(undefined);
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchUsers({ page: 1, search }));
    }, 300);

    return () => clearTimeout(timer);
  }, [dispatch, search]);

  const refresh = () => {
    dispatch(fetchUsers({ page: 1, search }));
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);

    await dispatch(deleteUser(userToDelete.id));

    setDeleting(false);
    setUserToDelete(null);

    refresh();
  };

  // Sort users by creation date (oldest first)
  const sortedUsers = [...list].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  );

  // Build pyramid from oldest user at the top
  const pyramidRows = [];
  let index = 0;
  let rowSize = 1;

  while (index < sortedUsers.length) {
    pyramidRows.push(sortedUsers.slice(index, index + rowSize));
    index += rowSize;
    rowSize++;
  }
  const isLoading = status === "loading";

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Users Pyramid</h1>
          <p className="text-sm text-gray-500 mt-1">
            Visual overview of registered users
          </p>
        </div>

        <button
          onClick={() => setFormModalUser(null)}
          className="bg-brand-gold text-brand-dark px-4 py-2 rounded-md font-semibold"
        >
          Add New User
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-8 w-full max-w-sm">
        <input
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10"
        />

        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-brand-dark" />
          </div>
        )}
      </div>

      {/* Pyramid */}
      <div className="bg-gray-50 rounded-xl p-6 overflow-x-auto">
        <div className="flex flex-col items-center gap-5 min-w-max">
          {isLoading && list.length === 0 && (
            <p className="text-gray-500">Loading users...</p>
          )}

          {!isLoading && list.length === 0 && (
            <p className="text-gray-500">No users found.</p>
          )}

          {pyramidRows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-4">
              {row.map((user) => (
                <div
                  key={user.id}
                  className={`bg-white shadow-md rounded-xl border border-gray-200 p-4 w-64 ${
                    isLoading ? "opacity-60" : ""
                  }`}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-16 h-16 flex items-center justify-center">
                      <UserAvatar user={user} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-brand-dark">
                        {user.firstName} {user.lastName}
                      </h3>

                      <p className="text-sm text-gray-500 break-all">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* Assigned Roles */}
                  <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {user.roles?.length > 0 ? (
                      user.roles.map((item) => (
                        <span
                          key={item.id}
                          className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700"
                        >
                          {item.role.name}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400">
                        No Role Assigned
                      </span>
                    )}
                  </div>
                  <div className="flex justify-center mt-4">
                    <StatusBadge status={user.membershipStatus} />
                  </div>

                  <div className="text-center mt-3">
                    {user.isActive ? (
                      <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                        Inactive
                      </span>
                    )}
                  </div>

                  <div className="flex justify-center gap-4 mt-4 border-t pt-3">
                    <button
                      onClick={() => setFormModalUser(user)}
                      className="text-brand-dark font-medium hover:underline"
                    >
                      Edit
                    </button>

                    {user.isActive && (
                      <button
                        onClick={() => setUserToDelete(user)}
                        className="text-red-600 font-medium hover:underline"
                      >
                        Deactivate
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-4">
        <p className="text-sm text-gray-500">
          Page {page} of {totalPages}
        </p>
      </div>

      {/* User Form */}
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
