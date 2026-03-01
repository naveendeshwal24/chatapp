import type { Middleware } from "@reduxjs/toolkit";

const loggerMiddleware: Middleware = () => (next) => (action) => {
  if (process.env.NODE_ENV === "development") {
    console.log("[Redux]", (action as { type: string }).type);
  }
  return next(action);
};

export default loggerMiddleware;
