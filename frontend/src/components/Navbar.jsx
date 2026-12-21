import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = ({ onMenuClick }) => {
const [profileOpen, setProfileOpen] = useState(false);
const profile = useSelector((state) => state.profile.profile);

const displayName = profile?.name?.trim() || "User";
const initial = displayName.charAt(0).toUpperCase();

return (
<nav className="h-[70px] bg-[#172d4d] text-white flex justify-between items-center gap-3 px-4 sm:px-[30px]">

  <div className="flex min-w-0 items-center gap-2 sm:gap-3">
    <button
      type="button"
      onClick={onMenuClick}
      aria-label="Open navigation menu"
      aria-controls="primary-navigation"
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md hover:bg-white/10 lg:hidden"
    >
      <span aria-hidden="true">☰</span>
    </button>

    <h2 className="min-w-0 truncate text-base font-bold sm:text-xl">
      Employee Management System
    </h2>
  </div>

  {/* Profile Information */}
  <div className="relative flex shrink-0 items-center gap-2 sm:gap-3">

    <span className="max-[480px]:hidden">
      Welcome, {displayName}
    </span>

    <button
      type="button"
      onClick={() => setProfileOpen((open) => !open)}
      aria-label={profileOpen ? "Close profile" : "Open profile"}
      aria-expanded={profileOpen}
      aria-controls="profile-menu"
      className="w-[38px] h-[38px] bg-white text-[#172d4d] rounded-full flex justify-center items-center font-bold overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-300"
    >
      {profile?.avatar ? (
        <img
          src={profile.avatar}
          alt={`${displayName}'s profile`}
          className="w-full h-full object-cover"
        />
      ) : (
        initial
      )}
      </button>

      {profileOpen && (
        <section
          id="profile-menu"
          aria-label="Profile information"
          className="absolute right-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw_-_2rem)] rounded-xl bg-white p-4 text-gray-800 shadow-lg ring-1 ring-black/10"
        >
          <p className="font-semibold text-[#172d4d]">{displayName}</p>
          <p className="text-sm text-gray-500">
            {profile?.jobTitle || "Job title not set"}
            {profile?.department ? ` - ${profile.department}` : ""}
          </p>

          <div className="my-3 border-t border-gray-100" />

          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="break-words">{profile?.email || "Not provided"}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Phone</dt>
              <dd>{profile?.phone || "Not provided"}</dd>
            </div>
          </dl>

          <Link
            to="/settings"
            onClick={() => setProfileOpen(false)}
            className="mt-4 block rounded-lg bg-blue-50 px-3 py-2 text-center text-sm font-medium text-blue-700 hover:bg-blue-100"
          >
            Edit profile
          </Link>
        </section>
      )}
  </div>

</nav>

);
};

export default Navbar;