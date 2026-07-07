import { useState, useEffect } from 'react';
import { DevConfig } from '../types';

const FALLBACK_DEV_CONFIG: DevConfig = {
  name: "Ran Dev",
  contact: {
    phone: "0895602592430",
    whatsapp: "0895602592430"
  },
  community: {
    name: "Ran Dev Community",
    website: "https://community.randev.com",
    discord: "https://discord.gg/9KUN2byKRM"
  },
  website: {
    portfolio: "https://sfl.gl/x2ic"
  }
};

export function useDevConfig() {
  const [config, setConfig] = useState<DevConfig>(FALLBACK_DEV_CONFIG);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/mcpeserver/MyAPI/main/config.json")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch developer config");
        return res.json();
      })
      .then(data => {
        if (data && data.name) {
          setConfig(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching developer config from API:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  return { config, loading, error };
}
