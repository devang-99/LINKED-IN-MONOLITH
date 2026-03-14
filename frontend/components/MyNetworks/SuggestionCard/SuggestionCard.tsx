/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */

"use client";

import { useState, useEffect } from "react";

import "./SuggestionCard.css";

import {
  Box,
  Typography,
  Avatar,
  Button,
  IconButton,
  Paper,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";

import {
  followUser,
  unfollowUser,
  getFollowStatus,
  getFollowersCount,
  toggleConnection,
  getConnectionStatus,
} from "../../../redux/network/network.service";

const backendUrl = "http://localhost:5000/uploads/";

interface User {
  id: string;
  firstName?: string;
  lastName?: string;
  headline?: string;
  profilePicture?: string;
  coverPicture?: string;
}

interface SuggestionCardProps {
  user: User;
  onRemove?: (id: string) => void;
}

export default function SuggestionCard({
  user,
  onRemove,
}: SuggestionCardProps) {

  const [followed, setFollowed] = useState(false);
  const [requested, setRequested] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);


  // =========================
  // FOLLOW STATUS
  // =========================
  const checkFollowStatus = async () => {
    try {

      const res = await getFollowStatus(user.id);

      setFollowed(res.data.isFollowing);

    } catch (err) {
      console.error("Follow status error:", err);
    }
  };


  // =========================
  // FOLLOWERS COUNT
  // =========================
  const fetchFollowersCount = async () => {
    try {

      const res = await getFollowersCount(user.id);

      setFollowersCount(res.data.followersCount);

    } catch (err) {
      console.error("Followers count error:", err);
    }
  };


  // =========================
  // CONNECTION STATUS
  // =========================
  const checkConnectionStatus = async () => {
    try {

      const res = await getConnectionStatus(user.id);

      if (res.data.status === "PENDING" && res.data.isSender) {
        setRequested(true);
      } else {
        setRequested(false);
      }

    } catch (err) {
      console.error("Connection status error:", err);
    }
  };


  // =========================
  // FOLLOW / UNFOLLOW
  // =========================
  const handleFollowToggle = async () => {
    try {

      if (followed) {

        await unfollowUser(user.id);

        setFollowed(false);

        setFollowersCount((prev) => Math.max(prev - 1, 0));

      } else {

        await followUser(user.id);

        setFollowed(true);

        setFollowersCount((prev) => prev + 1);

      }

    } catch (err) {
      console.error("Follow toggle error:", err);
    }
  };


  // =========================
  // CONNECT / CANCEL REQUEST
  // =========================
  const handleConnectToggle = async () => {
    try {

      const res = await toggleConnection(user.id);

      if (res.data.message === "Connection request sent") {
        setRequested(true);
      }

      if (res.data.message === "Connection request cancelled") {
        setRequested(false);
      }

    } catch (err) {
      console.error("Connection toggle error:", err);
    }
  };


  // =========================
  // INITIAL FETCH
  // =========================
  useEffect(() => {

    if (!user?.id) return;

    checkFollowStatus();
    fetchFollowersCount();
    checkConnectionStatus();

  }, [user.id]);


  return (
    <Paper elevation={0} className="suggestion-card">

      {/* COVER IMAGE */}
      <Box className="cover-wrapper">

        <img
          src={
            user.coverPicture
              ? backendUrl + user.coverPicture
              : "/default-cover.jpg"
          }
          alt="cover"
          className="cover-image"
        />

        {/* REMOVE CARD */}
        <IconButton
          className="close-btn"
          size="small"
          onClick={() => onRemove?.(user.id)}
        >
          <CloseIcon fontSize="small" />
        </IconButton>

      </Box>


      {/* PROFILE IMAGE */}
      <Box className="avatar-wrapper">

        <Avatar
          src={
            user.profilePicture
              ? backendUrl + user.profilePicture
              : "/default-avatar.png"
          }
          className="avatar"
        />

      </Box>


      <Box className="card-body">

        {/* NAME */}
        <Typography className="name">
          {user.firstName} {user.lastName}
        </Typography>


        {/* HEADLINE */}
        <Typography className="headline">
          {user.headline}
        </Typography>


        {/* FOLLOWERS */}
        <Typography className="followers">
          {followersCount} followers
        </Typography>


        {/* FOLLOW BUTTON */}
        <Button
          startIcon={!followed ? <AddIcon /> : undefined}
          className="follow-btn"
          variant={followed ? "contained" : "outlined"}
          fullWidth
          onClick={handleFollowToggle}
          sx={{ backgroundColor: "#1282f3" }}
        >
          {followed ? "Following" : "Follow"}
        </Button>


        {/* CONNECT BUTTON */}
        <Button
          variant={requested ? "contained" : "outlined"}
          fullWidth
          sx={{ mt: 1 }}
          onClick={handleConnectToggle}
        >
          {requested ? "Pending" : "Connect"}
        </Button>

      </Box>

    </Paper>
  );
}