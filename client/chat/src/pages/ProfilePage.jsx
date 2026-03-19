import { useRef, useState } from "react";
import Topbar from "../components/Topbar";
import { useAuthStore } from "../store/useAuthStore";

export default function ProfilePage() {
  const fileRef = useRef(null);

  const { authUser, updateProfile, isUpdatingProfile } = useAuthStore();

  const [fullname, setFullname] = useState(authUser?.fullname || "");

  const email = authUser?.email;
  const memberSince = new Date(authUser?.createdAt).toLocaleDateString();

  const onPick = () => fileRef.current?.click();

  // save name
  const handleSave = async () => {
    await updateProfile({ fullname });
  };

  // convert file → base64
  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = async () => {
      const base64 = reader.result;

      // auto save
      await updateProfile({
        profilePic: base64,
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Topbar active="profile" />

      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body items-center text-center">

            <h2 className="text-3xl font-bold">Profile</h2>

            {/* Avatar */}
            <div className="mt-6 relative">

              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-base-100 shadow-sm">
                {authUser?.profilePic ? (
                  <img
                    src={authUser.profilePic}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-base-300 grid place-items-center">
                    👤
                  </div>
                )}
              </div>

              <button
                onClick={onPick}
                className="btn btn-circle btn-sm btn-neutral absolute bottom-1 right-1"
              >
                📷
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onFile}
              />

            </div>

            <p className="mt-3 text-sm text-base-content/60">
              Click the camera icon to update your photo
            </p>

            {/* FORM */}

            <div className="mt-6 w-full max-w-xl text-left space-y-4">

              <div className="form-control">
                <label className="label">Full Name</label>
                <input
                  className="input input-bordered w-full"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                />
              </div>

              <div className="form-control">
                <label className="label">Email</label>
                <input
                  className="input input-bordered w-full"
                  value={email}
                  readOnly
                />
              </div>

              <div className="mt-8">

                <h3 className="text-xl font-bold">
                  Account Information
                </h3>

                <div className="mt-4 space-y-3">

                  <div className="flex justify-between text-sm">
                    <span>Member Since</span>
                    <span>{memberSince}</span>
                  </div>

                  <div className="divider my-0" />

                  <div className="flex justify-between text-sm">
                    <span>Status</span>
                    <span>Active</span>
                  </div>

                </div>

                <button
                  onClick={handleSave}
                  className="btn btn-neutral w-full mt-6"
                  disabled={isUpdatingProfile}
                >
                  {isUpdatingProfile ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}