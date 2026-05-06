import axios from "axios";

const API = axios.create({
  baseURL: "/api/evaluation-service",

  headers: {
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJjaGFyaXRoYTAyMTlAZ21haWwuY29tIiwiZXhwIjoxNzc4MDY0NTMzLCJpYXQiOjE3NzgwNjM2MzMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJkODYzMjZlNC04ZTUxLTRjMzItOTgzZC1lNWMyOGQ3ZTJkMjciLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJjaHVra2EgY2hhcml0aGEiLCJzdWIiOiJkNjdlNTU0MS1lYzA2LTRmOWEtODdiNi03ZTljNzY3YzAwMjYifSwiZW1haWwiOiJjaGFyaXRoYTAyMTlAZ21haWwuY29tIiwibmFtZSI6ImNodWtrYSBjaGFyaXRoYSIsInJvbGxObyI6ImF2LnNjLnU0YWllMjMxMDYiLCJhY2Nlc3NDb2RlIjoiUFRCTW1RIiwiY2xpZW50SUQiOiJkNjdlNTU0MS1lYzA2LTRmOWEtODdiNi03ZTljNzY3YzAwMjYiLCJjbGllbnRTZWNyZXQiOiJDRmVWWEtwU3dwUVpQcnNiIn0.gK-Gopud-wDv2OldFgV7uP2boXR9ntCiZ3erfBfOgBU",

    "Content-Type":
      "application/json",

    Accept: "application/json",
  },
});

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  let url = `/notifications?page=${page}&limit=${limit}`;

  if (type) {
    url += `&notification_type=${type}`;
  }

  const response = await API.get(url);

  return response.data;
};