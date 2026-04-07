// Checks whether the given string looks like a valid email address.
export const isValidEmail = (email) => {
  return /\S+@\S+\.\S+/.test(email);
};

// Validates the login form values.
export const validateLoginForm = ({ email, password }) => {
  if (!email || !password) {
    return "Please fill in both email and password.";
  }

  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }

  return "";
};

// Validates the register form values.
export const validateRegisterForm = ({
  name,
  email,
  password,
  confirmPassword
}) => {
  if (!name || !email || !password || !confirmPassword) {
    return "Please fill in all required fields.";
  }

  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }

  if (password !== confirmPassword) {
    return "Password and confirm password must match.";
  }

  return "";
};

// Formats a date string into a readable date and time.
export const formatDateTime = (value) => {
  if (!value) {
    return "Not available";
  }

  return new Date(value).toLocaleString();
};
