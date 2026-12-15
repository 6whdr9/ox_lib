import { Button, createStyles } from "@mantine/core";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import LibIcon from "../../../../components/LibIcon";

interface Props {
  icon: IconProp;
  canClose?: boolean;
  iconSize: number;
  handleClick: () => void;
}

const useStyles = createStyles((_theme, params: { canClose?: boolean; isClose?: boolean }) => ({
  button: {
    borderRadius: "var(--radius-sm)",
    width: 32,
    height: 32,
    minWidth: 32,
    textAlign: "center",
    justifyContent: "center",
    padding: 0,
    backgroundColor: "var(--bg-card)",
    border: "1px solid var(--border)",
    transition: "background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease",
    "&:hover:not(:disabled)": {
      backgroundColor: params.isClose ? "var(--danger-soft)" : "var(--primary-soft)",
      borderColor: params.isClose ? "var(--danger)" : "var(--primary)",
    },
  },
  root: {
    border: "1px solid var(--border)",
  },
  label: {
    color: params.canClose === false ? "var(--text-muted)" : "var(--text-main)",
    opacity: params.canClose === false ? 0.45 : 1,
  },
}));

const HeaderButton: React.FC<Props> = ({ icon, canClose, iconSize, handleClick }) => {
  const { classes } = useStyles({ canClose, isClose: icon === "xmark" });

  return (
    <Button
      variant="default"
      className={classes.button}
      classNames={{ label: classes.label, root: classes.root }}
      disabled={canClose === false}
      onClick={handleClick}
    >
      <LibIcon icon={icon} fontSize={iconSize} fixedWidth />
    </Button>
  );
};

export default HeaderButton;
