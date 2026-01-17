import { useEffect } from "react";
import "./boot.css";

export default function BootAnimation({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="boot-screen">
      <p>Booting OffSecDiary V2…</p>
    </div>
  );
}
