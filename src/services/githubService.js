const axios = require("axios");

const getGithubUser = async (username) => {
  const response = await axios.get(
    `https://api.github.com/users/${username}`
  );

  return response.data;
};

module.exports = {
  getGithubUser,
};