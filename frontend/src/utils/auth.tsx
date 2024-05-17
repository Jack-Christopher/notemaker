
export const isAuthenticated = () => {
  const token = localStorage.getItem("NM_token");

  // TODO: Implement the logic to verify if the token is valid
  
  return !!token;
};
