import * as http from "node:http";

console.log(
  "send: " +
    http.get({ hostname: "localhost", port: 8000, path: "/f#f" }, (res) => {
      res.on("data", (chunk) => console.log("received: " + chunk.toString()));
    }).path,
);
