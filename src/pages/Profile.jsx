import { useEffect, useState } from "react";
import API from "../api/axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const response = await API.get("/users/profile");

      setUser(response.data.user);
      setName(response.data.user.name);
    };

    fetchProfile();
  }, []);

  const updateProfile = async (e) => {
    e.preventDefault();

    const response = await API.put("/users/profile", { name });

    setUser(response.data.user);
    alert("Profile updated successfully");
  };

  if (!user) return <p>Loading profile...</p>;

  return (
    <div className="profile">
      <h2>My Profile</h2>

      <form onSubmit={updateProfile}>
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input value={user.email} disabled />

        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;