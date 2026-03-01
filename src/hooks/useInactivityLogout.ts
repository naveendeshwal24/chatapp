"use client";
import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { clearSession } from "@/utils/session";

const INACTIVE_MS = 5 * 60 * 1000; // 5 minutes

export function useInactivityLogout() {
  const dispatch = useDispatch();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const reset = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        dispatch(logout());
        clearSession();
        document.cookie = "accessToken=; path=/; max-age=0";
        window.location.href = "/login?reason=inactive";
      }, INACTIVE_MS);
    };

    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "click"];
    events.forEach(e => window.addEventListener(e, reset, { passive: true }));
    reset(); // start timer immediately

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach(e => window.removeEventListener(e, reset));
    };
  }, [dispatch]);
}
