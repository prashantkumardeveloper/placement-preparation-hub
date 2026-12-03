import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { changePassword, getProfile, updateProfile } from "../services/authService";
import { getProgress } from "../services/userService";

function Profile() {
  const { user, updateUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    college: user?.college || "",
    branch: user?.branch || "",
    graduationYear: user?.graduationYear || "",
    targetRole: user?.targetRole || "Software Engineer",
    bio: user?.bio || "",
    skills: Array.isArray(user?.skills) ? user.skills.join(", ") : "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });
  const [passwordStatus, setPasswordStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [profileRes, progressRes] = await Promise.all([
          getProfile(),
          getProgress(),
        ]);
        if (profileRes?.user) {
          const u = profileRes.user;
          updateUser(u);
          setProfileForm({
            name: u.name || "",
            college: u.college || "",
            branch: u.branch || "",
            graduationYear: u.graduationYear || "",
            targetRole: u.targetRole || "Software Engineer",
            bio: u.bio || "",
            skills: Array.isArray(u.skills) ? u.skills.join(", ") : "",
          });
        }
        if (progressRes?.progress) {
          setProgress(progressRes.progress);
        }
      } catch {
        // Non-blocking; shows cached user info
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [updateUser]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileStatus({ type: "", message: "" });
    try {
      const payload = {
        ...profileForm,
        graduationYear: profileForm.graduationYear ? Number(profileForm.graduationYear) : null,
        skills: profileForm.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await updateProfile(payload);
      updateUser(res.user);
      setProfileStatus({ type: "success", message: "Profile updated successfully." });
    } catch (err) {
      setProfileStatus({
        type: "error",
        message: err.response?.data?.message || "Failed to update profile.",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    setPasswordStatus({ type: "", message: "" });

    if (passwordForm.newPassword.length < 6) {
      setPasswordStatus({ type: "error", message: "New password must be at least 6 characters." });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      setPasswordStatus({ type: "error", message: "New passwords do not match." });
      return;
    }

    setSavingPassword(true);
    try {
      await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordStatus({ type: "success", message: "Password updated successfully." });
      setPasswordForm({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
    } catch (err) {
      setPasswordStatus({
        type: "error",
        message: err.response?.data?.message || "Failed to change password.",
      });
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Student Profile
          </h1>
          <p className="mt-1 text-slate-600 text-sm sm:text-base">
            Manage your academic details, track topic progress, and secure your account.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Summary & Progress */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center text-2xl font-bold mb-4">
                {(user?.name || "S").charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
              <p className="text-sm text-slate-500">{user?.email}</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold uppercase bg-blue-50 text-blue-700">
                {user?.role || "student"}
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Preparation Stats</h3>
              {loading ? (
                <p className="text-sm text-slate-500">Loading stats...</p>
              ) : progress ? (
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-slate-600">Solved Questions</span>
                    <span className="text-emerald-600">
                      {progress.solvedCount} / {progress.totalQuestions} ({progress.completionPercentage}%)
                    </span>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {Object.entries(progress.byDifficulty || {}).map(([level, counts]) => (
                      <div key={level} className="flex justify-between text-xs font-medium text-slate-600">
                        <span>{level}</span>
                        <span>
                          {counts.solved} / {counts.total}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {Object.entries(progress.byCategory || {}).map(([cat, counts]) => (
                      <div key={cat} className="flex justify-between text-xs font-medium text-slate-600">
                        <span>{cat}</span>
                        <span>
                          {counts.solved} / {counts.total}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">Progress data unavailable.</p>
              )}
            </div>
          </div>

          {/* Right Column: Profile & Password Forms */}
          <div className="lg:col-span-2 space-y-6">
            <form
              onSubmit={handleProfileSave}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-bold text-slate-900">Academic & Target Details</h2>

              {profileStatus.message && (
                <div
                  className={`p-3.5 rounded-xl text-sm font-medium ${
                    profileStatus.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-rose-50 text-rose-800 border border-rose-200"
                  }`}
                >
                  {profileStatus.message}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Target Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer"
                    value={profileForm.targetRole}
                    onChange={(e) => setProfileForm({ ...profileForm, targetRole: e.target.value })}
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-1">College / University</label>
                  <input
                    type="text"
                    placeholder="Your college"
                    value={profileForm.college}
                    onChange={(e) => setProfileForm({ ...profileForm, college: e.target.value })}
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Branch</label>
                  <input
                    type="text"
                    placeholder="e.g. CSE, IT"
                    value={profileForm.branch}
                    onChange={(e) => setProfileForm({ ...profileForm, branch: e.target.value })}
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Graduation Year</label>
                  <input
                    type="number"
                    min="1990"
                    max="2040"
                    placeholder="2026"
                    value={profileForm.graduationYear}
                    onChange={(e) => setProfileForm({ ...profileForm, graduationYear: e.target.value })}
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Skills (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="C++, Java, Python, React, SQL"
                  value={profileForm.skills}
                  onChange={(e) => setProfileForm({ ...profileForm, skills: e.target.value })}
                  className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Bio</label>
                <textarea
                  rows={3}
                  placeholder="Share your placement goals..."
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                  className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-60 transition cursor-pointer"
              >
                {savingProfile ? "Saving..." : "Save Profile"}
              </button>
            </form>

            <form
              onSubmit={handlePasswordSave}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-bold text-slate-900">Change Password</h2>

              {passwordStatus.message && (
                <div
                  className={`p-3.5 rounded-xl text-sm font-medium ${
                    passwordStatus.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-rose-50 text-rose-800 border border-rose-200"
                  }`}
                >
                  {passwordStatus.message}
                </div>
              )}

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Current Password</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                    }
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">New Password</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                    }
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Confirm New</label>
                  <input
                    type="password"
                    value={passwordForm.confirmNewPassword}
                    onChange={(e) =>
                      setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })
                    }
                    className="w-full border border-slate-300 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingPassword}
                className="bg-slate-900 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-800 disabled:opacity-60 transition cursor-pointer"
              >
                {savingPassword ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Profile;
