export const logger = (message, data = "") => {
  const log = {
    time: new Date().toISOString(),
    message,
    data,
  };

  localStorage.setItem("lastLog", JSON.stringify(log));
};