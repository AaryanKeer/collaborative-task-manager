import { useEffect, useState } from "react";
import { getMyProfile, updateMyProfile } from "../../api/userApi";
import "./Profile.css";

const Profile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getMyProfile().then((data) => {
      setName(data.name);
      setEmail(data.email);
    });
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await updateMyProfile(name);
      setName(updated.name);
      alert("Profile updated successfully");
    } catch {
      alert("Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} disabled />

        <label>Name</label>
        <input
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Saving..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
