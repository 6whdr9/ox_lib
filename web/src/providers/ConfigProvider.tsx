import { Context, createContext, useContext, useEffect, useState } from "react";
import { MantineColor } from "@mantine/core";
import { fetchNui } from "../utils/fetchNui";
import { useNuiEvent } from "../hooks/useNuiEvent";
import { applyWhdrTheme, loadInitialWhdrTheme, WhdrThemeName, WhdrThemePayload } from "../theme/whdrTheme";

interface Config {
  primaryColor: MantineColor;
  primaryShade: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  whdrTheme?: WhdrThemePayload;
}

interface ConfigCtxValue {
  config: Config;
  setConfig: (config: Config) => void;
  whdrTheme: WhdrThemeName;
  whdrAccent: string;
  updateWhdrTheme: (payload: WhdrThemePayload) => void;
}

const ConfigCtx = createContext<ConfigCtxValue | null>(null);

const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<Config>({
    primaryColor: "blue",
    primaryShade: 6,
  });

  const [whdrState, setWhdrState] = useState<{ theme: WhdrThemeName; accent: string }>(() => loadInitialWhdrTheme());

  const updateWhdrTheme = (payload: WhdrThemePayload) => {
    const applied = applyWhdrTheme(payload);
    setWhdrState(applied);
  };

  useNuiEvent<WhdrThemePayload>("setWhdrTheme", (data) => {
    updateWhdrTheme(data);
  });

  useEffect(() => {
    fetchNui<Config>("getConfig")
      .then((data) => {
        if (data) {
          setConfig(data);
          if (data.whdrTheme) {
            updateWhdrTheme(data.whdrTheme);
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <ConfigCtx.Provider
      value={{
        config,
        setConfig,
        whdrTheme: whdrState.theme,
        whdrAccent: whdrState.accent,
        updateWhdrTheme,
      }}
    >
      {children}
    </ConfigCtx.Provider>
  );
};

export default ConfigProvider;

export const useConfig = () => useContext<ConfigCtxValue>(ConfigCtx as Context<ConfigCtxValue>);
