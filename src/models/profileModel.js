const db = require("../config/db");

// Save profile
const saveProfile = async (profileData) => {
  const query = `
    INSERT INTO profiles
    (
      username,
      name,
      followers,
      following,
      public_repos,
      public_gists,
      account_created,
      repo_follower_ratio
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    profileData.username,
    profileData.name,
    profileData.followers,
    profileData.following,
    profileData.public_repos,
    profileData.public_gists,
    profileData.account_created,
    profileData.repo_follower_ratio,
  ];

  const [result] = await db.promise().query(query, values);

  return result;
};

// Get all profiles
const getAllProfiles = async () => {
  const [rows] = await db.promise().query(
    "SELECT * FROM profiles"
  );

  return rows;
};

// Get profile by username
const getProfileByUsername = async (username) => {
  const [rows] = await db.promise().query(
    "SELECT * FROM profiles WHERE username = ?",
    [username]
  );

  return rows[0];
};

module.exports = {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
};