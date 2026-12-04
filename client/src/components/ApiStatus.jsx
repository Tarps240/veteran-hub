// ApiStatus.jsx

import { useEffect, useState } from "react";
import { getApiHealth } from "../services/api";

export default function ApiStatus() {
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        let active = true;

        getApiHealth()
          .then(() => {
            if (active) setStatus("connected");
          })
          .catch((error) => {
            console.error("API connection failed:", error);
            if (active) setStatus("offline")
          });

        return () => {
            active = false;
        };
    }, []);

    const styles = {
      checking: "text-gray-500",
      connected: "text-green-700",
      offline: "text-red-700",  
    };
    
    const labels = {
      checking: "Checking...",
      connected: "Connected",
      offline: "Offline",
    };

    return (
      <p className={`text-sm font-semibold ${styles[status]}`}>
        API: {labels[status]}
      </p>  
    );
}