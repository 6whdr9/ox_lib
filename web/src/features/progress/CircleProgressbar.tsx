import React from "react";
import { createStyles, keyframes, RingProgress, Stack, Text, useMantineTheme } from "@mantine/core";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { CircleProgressbarProps } from "../../typings";

// 33.5 is the r of the circle
const progressCircle = keyframes({
  "0%": { strokeDasharray: `0, ${33.5 * 2 * Math.PI}` },
  "100%": { strokeDasharray: `${33.5 * 2 * Math.PI}, 0` },
});

const useStyles = createStyles((_theme, params: { position: "middle" | "bottom"; duration: number }) => ({
  container: {
    width: "100%",
    height: params.position === "middle" ? "100%" : "22%",
    bottom: 0,
    position: "absolute",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: "none",
  },
  progress: {
    "> svg > circle:nth-child(1)": {
      stroke: "rgba(255, 255, 255, 0.12)",
    },
    "> svg > circle:nth-child(2)": {
      stroke: "var(--primary)",
      filter: "drop-shadow(0 0 6px var(--primary))",
      transition: "none",
      animation: `${progressCircle} linear forwards`,
      animationDuration: `${params.duration}ms`,
    },
  },
  value: {
    textAlign: "center",
    fontFamily: "var(--font-mono)",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 800,
    fontSize: "0.95rem",
    color: "var(--text-main)",
  },
  label: {
    textAlign: "center",
    fontSize: "0.86rem",
    fontWeight: 700,
    color: "var(--text-main)",
    marginTop: 4,
    maxWidth: 180,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  wrapper: {
    marginTop: params.position === "middle" ? 25 : undefined,
    backgroundColor: "var(--hud-surface-strong)",
    backgroundImage: "var(--ambient-glow)",
    backdropFilter: "var(--blur-hud)",
    WebkitBackdropFilter: "var(--blur-hud)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-shell)",
    boxShadow: "var(--shadow-card)",
    padding: "12px 16px",
  },
}));

const CircleProgressbar: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  const [progressDuration, setProgressDuration] = React.useState(0);
  const [position, setPosition] = React.useState<"middle" | "bottom">("middle");
  const [value, setValue] = React.useState(0);
  const [label, setLabel] = React.useState("");
  const theme = useMantineTheme();
  const { classes } = useStyles({ position, duration: progressDuration });

  useNuiEvent("progressCancel", () => {
    setValue(99);
    setVisible(false);
  });

  useNuiEvent<CircleProgressbarProps>("circleProgress", (data) => {
    if (visible) return;
    setVisible(true);
    setValue(0);
    setLabel(data.label || "");
    setProgressDuration(data.duration);
    setPosition(data.position || "middle");
    const onePercent = data.duration * 0.01;
    const updateProgress = setInterval(() => {
      setValue((previousValue) => {
        const newValue = previousValue + 1;
        newValue >= 100 && clearInterval(updateProgress);
        return newValue;
      });
    }, onePercent);
  });

  return (
    <>
      <Stack spacing={0} className={classes.container}>
        <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
          <Stack spacing={0} align="center" className={classes.wrapper}>
            <RingProgress
              size={90}
              thickness={7}
              sections={[{ value: 0, color: theme.primaryColor }]}
              onAnimationEnd={() => setVisible(false)}
              className={classes.progress}
              label={<Text className={classes.value}>{value}%</Text>}
            />
            {label && <Text className={classes.label}>{label}</Text>}
          </Stack>
        </ScaleFade>
      </Stack>
    </>
  );
};

export default CircleProgressbar;
