import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});


// =============================
// FOLLOW SYSTEM
// =============================

// Follow user
export const followUser = async (userId: string) => {
  return API.post(`/follow/${userId}`);
};

// Unfollow user
export const unfollowUser = async (userId: string) => {
  return API.delete(`/follow/${userId}`);
};

// Get follow status
export const getFollowStatus = async (userId: string) => {
  return API.get(`/follow/status/${userId}`);
};

// Get followers count
export const getFollowersCount = async (userId: string) => {
  return API.get(`/follow/count/${userId}`);
};



// =============================
// CONNECTION SYSTEM
// =============================

// Toggle connection request
// Connect → Pending
// Pending → Cancel
export const toggleConnection = async (userId: string) => {
  return API.post(`/connections/request/${userId}`);
};

// Get connection status between users
export const getConnectionStatus = async (userId: string) => {
  return API.get(`/connections/status/${userId}`);
};

// Get received connection requests
export const getReceivedRequests = async () => {
  return API.get(`/connections/requests`);
};

// Get sent connection requests
export const getSentRequests = async () => {
  return API.get(`/connections/sent`);
};

// Accept connection request
export const acceptConnection = async (connectionId: string) => {
  return API.post(`/connections/accept/${connectionId}`);
};

// Reject connection request
export const rejectConnection = async (connectionId: string) => {
  return API.post(`/connections/reject/${connectionId}`);
};

// Get all connections
export const getConnections = async () => {
  return API.get(`/connections`);
};