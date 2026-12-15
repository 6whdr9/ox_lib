import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { Box, createStyles, Group } from "@mantine/core";
import ReactMarkdown from "react-markdown";
import ScaleFade from "../../transitions/ScaleFade";
import remarkGfm from "remark-gfm";
import type { TextUiPosition, TextUiProps } from "../../typings";
import MarkdownComponents from "../../config/MarkdownComponents";
import LibIcon from "../../components/LibIcon";

const useStyles = createStyles((_theme, params: { position?: TextUiPosition }) => ({
  wrapper: {
    height: "100%",
    width: "100%",
    position: "absolute",
    display: "flex",
    pointerEvents: "none",
    alignItems:
      params.position === "top-center" ? "flex-start" : params.position === "bottom-center" ? "flex-end" : "center",
    justifyContent:
      params.position === "right-center" ? "flex-end" : params.position === "left-center" ? "flex-start" : "center",
    padding: 16,
  },
  container: {
    fontSize: "0.94rem",
    fontWeight: 600,
    padding: "10px 16px",
    backgroundColor: "var(--hud-surface-strong)",
    backgroundImage: "var(--ambient-glow)",
    backdropFilter: "var(--blur-hud)",
    WebkitBackdropFilter: "var(--blur-hud)",
    color: "var(--text-main)",
    fontFamily: "var(--font-sans)",
    borderRadius: "var(--radius)",
    border: "1px solid var(--border)",
    borderInlineStart: "3px solid var(--primary)",
    boxShadow: "var(--shadow-card)",
  },
  iconBadge: {
    width: 30,
    height: 30,
    borderRadius: "var(--radius-sm)",
    backgroundColor: "var(--primary-soft)",
    border: "1px solid var(--primary)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--primary)",
    boxShadow: "0 0 12px var(--primary-soft)",
    flexShrink: 0,
  },
}));

const TextUI: React.FC = () => {
  const [data, setData] = React.useState<TextUiProps>({
    text: "",
    position: "right-center",
  });
  const [visible, setVisible] = React.useState(false);
  const { classes } = useStyles({ position: data.position });

  useNuiEvent<TextUiProps>("textUi", (data) => {
    if (!data.position) data.position = "right-center"; // Default right position
    setData(data);
    setVisible(true);
  });

  useNuiEvent("textUiHide", () => setVisible(false));

  return (
    <>
      <Box className={classes.wrapper}>
        <ScaleFade visible={visible}>
          <Box style={data.style} className={classes.container}>
            <Group spacing={12} noWrap>
              {data.icon && (
                <Box
                  className={classes.iconBadge}
                  style={{
                    alignSelf: !data.alignIcon || data.alignIcon === "center" ? "center" : "start",
                    color: data.iconColor || "var(--primary)",
                    borderColor: data.iconColor || "var(--primary)",
                  }}
                >
                  <LibIcon icon={data.icon} fixedWidth size="sm" animation={data.iconAnimation} />
                </Box>
              )}
              <ReactMarkdown components={MarkdownComponents} remarkPlugins={[remarkGfm]}>
                {data.text}
              </ReactMarkdown>
            </Group>
          </Box>
        </ScaleFade>
      </Box>
    </>
  );
};

export default TextUI;
