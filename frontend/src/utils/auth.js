export const saveAuth = (data) => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
};

export const getAuth = () => ({
  token: localStorage.getItem("token"),
  role: localStorage.getItem("role")
});

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
