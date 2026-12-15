import React from "react";
import { Box, createStyles, Text } from "@mantine/core";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { ProgressbarProps } from "../../typings";

const useStyles = createStyles(() => ({
  wrapper: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bottom: 44,
    position: "absolute",
    pointerEvents: "none",
  },
  card: {
    width: "min(360px, 84vw)",
    backgroundColor: "var(--hud-surface-strong)",
    backgroundImage: "var(--ambient-glow)",
    backdropFilter: "var(--blur-hud)",
    WebkitBackdropFilter: "var(--blur-hud)",
    borderRadius: "var(--radius)",
    border: "1px solid var(--border)",
    boxShadow: "var(--shadow-card)",
    padding: "12px 16px 14px",
    transition: "border-color 0.18s ease",
  },
  cardDone: {
    borderColor: "var(--success)",
  },
  cardCancelled: {
    borderColor: "var(--danger)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 10,
  },
  labelGroup: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
    flex: 1,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: "var(--radius-pill)",
    backgroundColor: "var(--primary)",
    boxShadow: "0 0 10px var(--primary)",
    flexShrink: 0,
    animation: "whdrPulse 1.4s infinite ease-in-out",
  },
  label: {
    textOverflow: "ellipsis",
    overflow: "hidden",
    whiteSpace: "nowrap",
    fontSize: "0.92rem",
    fontWeight: 700,
    color: "var(--text-main)",
    letterSpacing: "-0.01em",
  },
  percent: {
    fontFamily: "var(--font-mono)",
    fontVariantNumeric: "tabular-nums",
    fontSize: "0.84rem",
    fontWeight: 700,
    color: "var(--secondary-accent)",
    flexShrink: 0,
  },
  track: {
    width: "100%",
    height: 8,
    borderRadius: "var(--radius-pill)",
    backgroundColor: "rgba(255, 255, 255, 0.10)",
    overflow: "hidden",
  },
  bar: {
    height: "100%",
    borderRadius: "var(--radius-pill)",
    background: "linear-gradient(90deg, var(--primary), var(--secondary-accent))",
    boxShadow: "0 0 12px var(--primary)",
  },
}));

const Progressbar: React.FC = () => {
  const { classes, cx } = useStyles();
  const [visible, setVisible] = React.useState(false);
  const [label, setLabel] = React.useState("");
  const [duration, setDuration] = React.useState(0);
  const [percent, setPercent] = React.useState(0);
  const [status, setStatus] = React.useState<"running" | "done" | "cancelled">("running");
  const timerRef = React.useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  React.useEffect(() => clearTimer, []);

  useNuiEvent("progressCancel", () => {
    clearTimer();
    setStatus("cancelled");
    setVisible(false);
  });

  useNuiEvent<ProgressbarProps>("progress", (data) => {
    clearTimer();
    setStatus("running");
    setPercent(0);
    setLabel(data.label);
    setDuration(data.duration);
    setVisible(true);

    const start = Date.now();
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / Math.max(data.duration, 1)) * 100));
      setPercent(pct);
      if (pct >= 100) clearTimer();
    }, 50);
  });

  return (
    <>
      <Box className={classes.wrapper}>
        <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
          <Box
            className={cx(
              classes.card,
              status === "done" && classes.cardDone,
              status === "cancelled" && classes.cardCancelled,
            )}
          >
            <Box className={classes.header}>
              <Box className={classes.labelGroup}>
                <Box className={classes.pulseDot} />
                <Text className={classes.label}>{label}</Text>
              </Box>
              <Text className={classes.percent}>{percent}%</Text>
            </Box>
            <Box className={classes.track}>
              <Box
                className={classes.bar}
                onAnimationEnd={() => {
                  clearTimer();
                  setPercent(100);
                  setStatus("done");
                  setVisible(false);
                }}
                sx={{
                  animation: "progress-bar linear forwards",
                  animationDuration: `${duration}ms`,
                }}
              />
            </Box>
          </Box>
        </ScaleFade>
      </Box>
    </>
  );
};

export default Progressbar;
