import { Button, createStyles, Group, HoverCard, Image, Progress, Stack, Text } from "@mantine/core";
import ReactMarkdown from "react-markdown";
import { ContextMenuProps, Option } from "../../../../typings";
import { fetchNui } from "../../../../utils/fetchNui";
import { isIconUrl } from "../../../../utils/isIconUrl";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import MarkdownComponents from "../../../../config/MarkdownComponents";
import LibIcon from "../../../../components/LibIcon";

const openMenu = (id: string | undefined) => {
  fetchNui<ContextMenuProps>("openContext", { id: id, back: false });
};

const clickContext = (id: string) => {
  fetchNui("clickContext", id);
};

const useStyles = createStyles((_theme, params: { disabled?: boolean; readOnly?: boolean }) => ({
  inner: {
    justifyContent: "flex-start",
  },
  label: {
    width: "100%",
    color: params.disabled ? "var(--text-muted)" : "var(--text-main)",
    whiteSpace: "pre-wrap",
    opacity: params.disabled ? 0.55 : 1,
  },
  button: {
    height: "fit-content",
    width: "100%",
    padding: "10px 12px",
    backgroundColor: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    transition: "transform 0.16s ease, border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease",
    "&:hover": {
      backgroundColor: params.readOnly ? "var(--bg-card)" : "var(--primary-soft)",
      borderColor: params.readOnly ? "var(--border)" : "var(--primary)",
      transform: params.readOnly ? "none" : "translateY(-1px)",
      cursor: params.readOnly ? "default" : "pointer",
    },
    "&:active": {
      transform: params.readOnly ? "none" : "translateY(0)",
    },
    "&:disabled": {
      backgroundColor: "var(--bg-panel)",
      borderColor: "var(--border)",
      opacity: 0.55,
    },
  },
  iconImage: {
    maxWidth: "24px",
    maxHeight: "24px",
    objectFit: "contain",
  },
  description: {
    color: "var(--text-muted)",
    fontSize: "0.78rem",
    fontWeight: 400,
    lineHeight: 1.35,
  },
  dropdown: {
    padding: 12,
    backgroundColor: "var(--hud-surface-strong)",
    backgroundImage: "var(--ambient-glow)",
    backdropFilter: "var(--blur-hud)",
    WebkitBackdropFilter: "var(--blur-hud)",
    color: "var(--text-main)",
    fontSize: "0.84rem",
    maxWidth: 268,
    width: "fit-content",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    boxShadow: "var(--shadow-card)",
  },
  buttonStack: {
    gap: 4,
    flex: "1",
  },
  buttonGroup: {
    gap: 10,
    flexWrap: "nowrap",
    alignItems: "center",
  },
  buttonIconContainer: {
    width: 30,
    height: 30,
    borderRadius: "var(--radius-sm)",
    backgroundColor: "var(--primary-soft)",
    border: "1px solid var(--border)",
    justifyContent: "center",
    alignItems: "center",
    color: "var(--primary)",
    flexShrink: 0,
  },
  buttonTitleText: {
    overflowWrap: "break-word",
    fontWeight: 700,
    fontSize: "0.9rem",
  },
  buttonArrowContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 22,
    height: 22,
    color: "var(--text-muted)",
  },
}));

const ContextButton: React.FC<{
  option: [string, Option];
}> = ({ option }) => {
  const button = option[1];
  const buttonKey = option[0];
  const { classes } = useStyles({ disabled: button.disabled, readOnly: button.readOnly });

  return (
    <>
      <HoverCard
        position="right-start"
        disabled={button.disabled || !(button.metadata || button.image)}
        openDelay={200}
      >
        <HoverCard.Target>
          <Button
            classNames={{ inner: classes.inner, label: classes.label, root: classes.button }}
            onClick={() =>
              !button.disabled && !button.readOnly
                ? button.menu
                  ? openMenu(button.menu)
                  : clickContext(buttonKey)
                : null
            }
            variant="default"
            disabled={button.disabled}
          >
            <Group position="apart" w="100%" noWrap>
              <Stack className={classes.buttonStack}>
                {(button.title || Number.isNaN(+buttonKey)) && (
                  <Group className={classes.buttonGroup}>
                    {button?.icon && (
                      <Stack className={classes.buttonIconContainer}>
                        {typeof button.icon === "string" && isIconUrl(button.icon) ? (
                          <img src={button.icon} className={classes.iconImage} alt="Missing img" />
                        ) : (
                          <LibIcon
                            icon={button.icon as IconProp}
                            fixedWidth
                            size="lg"
                            style={{ color: button.iconColor }}
                            animation={button.iconAnimation}
                          />
                        )}
                      </Stack>
                    )}
                    <Text className={classes.buttonTitleText}>
                      <ReactMarkdown components={MarkdownComponents}>{button.title || buttonKey}</ReactMarkdown>
                    </Text>
                  </Group>
                )}
                {button.description && (
                  <Text className={classes.description}>
                    <ReactMarkdown components={MarkdownComponents}>{button.description}</ReactMarkdown>
                  </Text>
                )}
                {button.progress !== undefined && (
                  <Progress value={button.progress} size="sm" color={button.colorScheme || "dark.3"} />
                )}
              </Stack>
              {(button.menu || button.arrow) && button.arrow !== false && (
                <Stack className={classes.buttonArrowContainer}>
                  <LibIcon icon="chevron-right" fixedWidth />
                </Stack>
              )}
            </Group>
          </Button>
        </HoverCard.Target>
        <HoverCard.Dropdown className={classes.dropdown}>
          {button.image && <Image src={button.image} />}
          {Array.isArray(button.metadata) ? (
            button.metadata.map(
              (
                metadata: string | { label: string; value?: any; progress?: number; colorScheme?: string },
                index: number,
              ) => (
                <>
                  <Text key={`context-metadata-${index}`}>
                    {typeof metadata === "string" ? `${metadata}` : `${metadata.label}: ${metadata?.value ?? ""}`}
                  </Text>

                  {typeof metadata === "object" && metadata.progress !== undefined && (
                    <Progress
                      value={metadata.progress}
                      size="sm"
                      color={metadata.colorScheme || button.colorScheme || "dark.3"}
                    />
                  )}
                </>
              ),
            )
          ) : (
            <>
              {typeof button.metadata === "object" &&
                Object.entries(button.metadata).map((metadata: { [key: string]: any }, index) => (
                  <Text key={`context-metadata-${index}`}>
                    {metadata[0]}: {metadata[1]}
                  </Text>
                ))}
            </>
          )}
        </HoverCard.Dropdown>
      </HoverCard>
    </>
  );
};

export default ContextButton;
