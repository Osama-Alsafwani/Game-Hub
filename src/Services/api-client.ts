import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "ec267fb3cef44ad591757614f48720e5",
  },
});
