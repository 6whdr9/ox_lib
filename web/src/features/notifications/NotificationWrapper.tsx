import { useNuiEvent } from "../../hooks/useNuiEvent";
import { toast, Toaster } from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import { Box, Center, createStyles, Group, keyframes, RingProgress, Stack, Text, ThemeIcon } from "@mantine/core";
import React, { useState } from "react";
import tinycolor from "tinycolor2";
import type { NotificationProps } from "../../typings";
import MarkdownComponents from "../../config/MarkdownComponents";
import LibIcon from "../../components/LibIcon";

import type { ToastPosition } from "react-hot-toast";

const customPositions = {
  "center-left": {
    position: "top-left",
    containerStyle: {
      top: "50%",
      bottom: "auto",
      transform: "translateY(-50%)",
    },
  },
  center: {
    position: "top-center",
    containerStyle: {
      top: "50%",
      bottom: "auto",
      transform: "translateY(-50%)",
    },
  },
  "center-right": {
    position: "top-right",
    containerStyle: {
      top: "50%",
      bottom: "auto",
      transform: "translateY(-50%)",
    },
  },
} as const satisfies Record<
  string,
  {
    position: ToastPosition;
    containerStyle: React.CSSProperties;
  }
>;

type CustomPosition = keyof typeof customPositions;

const isCustomPosition = (position: string): position is CustomPosition => position in customPositions;

const useStyles = createStyles(() => ({
  container: {
    width: 332,
    maxWidth: "88vw",
    height: "fit-content",
    backgroundColor: "var(--hud-surface-strong)",
    backgroundImage: "var(--ambient-glow)",
    backdropFilter: "var(--blur-hud)",
    WebkitBackdropFilter: "var(--blur-hud)",
    color: "var(--text-main)",
    padding: "12px 14px",
    borderRadius: "var(--radius)",
    border: "1px solid var(--border)",
    borderInlineStartWidth: 3,
    borderInlineStartStyle: "solid",
    fontFamily: "var(--font-sans)",
    boxShadow: "var(--shadow-card)",
  },
  title: {
    fontWeight: 700,
    fontSize: "0.94rem",
    color: "var(--text-main)",
    lineHeight: 1.3,
    letterSpacing: "-0.01em",
  },
  description: {
    fontSize: "0.82rem",
    color: "var(--text-muted)",
    fontFamily: "var(--font-sans)",
    lineHeight: 1.4,
    marginTop: 2,
  },
  descriptionOnly: {
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "var(--text-main)",
    fontFamily: "var(--font-sans)",
    lineHeight: 1.4,
  },
}));

const createAnimation = (from: string, to: string, visible: boolean) =>
  keyframes({
    from: {
      opacity: visible ? 0 : 1,
      transform: `translate${from}`,
    },
    to: {
      opacity: visible ? 1 : 0,
      transform: `translate${to}`,
    },
  });

const getAnimation = (visible: boolean, position: string) => {
  const animationOptions = visible ? "0.2s ease-out forwards" : "0.4s ease-in forwards";
  let animation: { from: string; to: string };

  if (visible) {
    animation = position.includes("bottom") ? { from: "Y(30px)", to: "Y(0px)" } : { from: "Y(-30px)", to: "Y(0px)" };
  } else {
    if (position.includes("right")) {
      animation = { from: "X(0px)", to: "X(100%)" };
    } else if (position.includes("left")) {
      animation = { from: "X(0px)", to: "X(-100%)" };
    } else if (position === "top-center") {
      animation = { from: "Y(0px)", to: "Y(-100%)" };
    } else if (position === "bottom-center") {
      animation = { from: "Y(0px)", to: "Y(100%)" };
    } else {
      animation = { from: "X(0px)", to: "X(100%)" };
    }
  }

  return `${createAnimation(animation.from, animation.to, visible)} ${animationOptions}`;
};

const durationCircle = keyframes({
  "0%": { strokeDasharray: `0, ${15.1 * 2 * Math.PI}` },
  "100%": { strokeDasharray: `${15.1 * 2 * Math.PI}, 0` },
});

const Notifications: React.FC = () => {
  const { classes } = useStyles();
  const [toastKey, setToastKey] = useState(0);

  useNuiEvent<NotificationProps>("notify", (data) => {
    if (!data.title && !data.description) return;

    const toastId = data.id?.toString();
    const duration = data.duration || 3000;

    let iconColor: string;
    let position = data.position || "top-right";

    data.showDuration = data.showDuration !== undefined ? data.showDuration : true;

    if (toastId) setToastKey((prevKey) => prevKey + 1);

    // Backwards compat with old notifications
    switch (position) {
      case "top":
        position = "top-center";
        break;
      case "bottom":
        position = "bottom-center";
        break;
    }

    if (!data.icon) {
      switch (data.type) {
        case "error":
          data.icon = "circle-xmark";
          break;
        case "success":
          data.icon = "circle-check";
          break;
        case "warning":
          data.icon = "circle-exclamation";
          break;
        default:
          data.icon = "circle-info";
          break;
      }
    }

    let accentColor: string;
    let accentSoft: string;
    if (!data.iconColor) {
      switch (data.type) {
        case "error":
          iconColor = "#ef4444";
          accentColor = "var(--danger)";
          accentSoft = "var(--danger-soft)";
          break;
        case "success":
          iconColor = "#10b981";
          accentColor = "var(--success)";
          accentSoft = "var(--success-soft)";
          break;
        case "warning":
          iconColor = "#f59e0b";
          accentColor = "var(--warning)";
          accentSoft = "var(--warning-soft)";
          break;
        default:
          iconColor = "#38bdf8";
          accentColor = "var(--primary)";
          accentSoft = "var(--primary-soft)";
          break;
      }
    } else {
      iconColor = tinycolor(data.iconColor).toRgbString();
      accentColor = iconColor;
      accentSoft = tinycolor(data.iconColor).setAlpha(0.16).toRgbString();
    }

    toast.custom(
      (t) => (
        <Box
          sx={{
            animation: getAnimation(t.visible, position),
            borderInlineStartColor: accentColor,
            ...data.style,
          }}
          className={`${classes.container}`}
        >
          <Group noWrap spacing={12}>
            {data.icon && (
              <>
                {data.showDuration ? (
                  <RingProgress
                    key={toastKey}
                    size={40}
                    thickness={2.5}
                    sections={[{ value: 100, color: iconColor }]}
                    style={{ alignSelf: !data.alignIcon || data.alignIcon === "center" ? "center" : "start" }}
                    styles={{
                      root: {
                        "> svg > circle:nth-of-type(1)": {
                          stroke: "var(--border)",
                        },
                        "> svg > circle:nth-of-type(2)": {
                          animation: `${durationCircle} linear forwards reverse`,
                          animationDuration: `${duration}ms`,
                        },
                        margin: -3,
                      },
                    }}
                    label={
                      <Center>
                        <ThemeIcon
                          radius="xl"
                          size={30}
                          sx={{
                            backgroundColor: accentSoft,
                            color: accentColor,
                            border: `1px solid ${accentColor}`,
                          }}
                        >
                          <LibIcon icon={data.icon} fixedWidth color={accentColor} animation={data.iconAnimation} />
                        </ThemeIcon>
                      </Center>
                    }
                  />
                ) : (
                  <ThemeIcon
                    radius="md"
                    size={34}
                    sx={{
                      backgroundColor: accentSoft,
                      color: accentColor,
                      border: `1px solid ${accentColor}`,
                      boxShadow: `0 0 12px ${accentSoft}`,
                    }}
                    style={{ alignSelf: !data.alignIcon || data.alignIcon === "center" ? "center" : "start" }}
                  >
                    <LibIcon icon={data.icon} fixedWidth color={accentColor} animation={data.iconAnimation} />
                  </ThemeIcon>
                )}
              </>
            )}
            <Stack spacing={0}>
              {data.title && <Text className={classes.title}>{data.title}</Text>}
              {data.description && (
                <ReactMarkdown
                  components={MarkdownComponents}
                  className={`${!data.title ? classes.descriptionOnly : classes.description} description`}
                >
                  {data.description}
                </ReactMarkdown>
              )}
            </Stack>
          </Group>
        </Box>
      ),
      {
        id: toastId,
        duration,
        ...(isCustomPosition(position) ? { toasterId: position } : { position: position as ToastPosition }),
      },
    );
  });

  return (
    <>
      <Toaster />

      {Object.entries(customPositions).map(([id, options]) => (
        <Toaster key={id} toasterId={id} position={options.position} containerStyle={options.containerStyle} />
      ))}
    </>
  );
};

export default Notifications;
