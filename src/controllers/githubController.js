const githubService = require("../services/githubService");
const profileModel = require("../models/profileModel");

// Analyze GitHub Profile and Save
const analyzeProfile = async (req, res) => {
    try {
        const { username } = req.params;

        // Fetch user from GitHub
        const user = await githubService.getGithubUser(username);

        // Generate insights
        const repoFollowerRatio =
            user.followers > 0
                ? (user.public_repos / user.followers).toFixed(2)
                : user.public_repos;

        // Save to database
        await profileModel.saveProfile({
            username: user.login,
            name: user.name,
            followers: user.followers,
            following: user.following,
            public_repos: user.public_repos,
            public_gists: user.public_gists,
            account_created: user.created_at
                .replace("T", " ")
                .replace("Z", ""),
            repo_follower_ratio: repoFollowerRatio,
        });

        res.status(201).json({
            success: true,
            message: "Profile analyzed and saved successfully",
            data: {
                username: user.login,
                name: user.name,
                followers: user.followers,
                following: user.following,
                publicRepos: user.public_repos,
                publicGists: user.public_gists,
                repoFollowerRatio,
            },
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get all analyzed profiles
const getAllProfiles = async (req, res) => {
    try {
        const profiles = await profileModel.getAllProfiles();

        res.status(200).json({
            success: true,
            count: profiles.length,
            data: profiles,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get one profile by username
const getProfileByUsername = async (req, res) => {
    try {
        const { username } = req.params;

        const profile = await profileModel.getProfileByUsername(
            username
        );

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
            });
        }

        res.status(200).json({
            success: true,
            data: profile,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    analyzeProfile,
    getAllProfiles,
    getProfileByUsername,
};