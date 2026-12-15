import { Box, createStyles, Text } from "@mantine/core";
import React from "react";

const useStyles = createStyles(() => ({
  container: {
    textAlign: "center",
    backgroundColor: "var(--bg-panel)",
    borderBottom: "1px solid var(--border)",
    height: 56,
    width: 384,
    padding: "0 18px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontSize: "1.1rem",
    textTransform: "uppercase",
    fontWeight: 800,
    letterSpacing: "0.02em",
    color: "var(--text-main)",
  },
}));

const Header: React.FC<{ title: string }> = ({ title }) => {
  const { classes } = useStyles();

  return (
    <Box className={classes.container}>
      <Text className={classes.heading}>{title}</Text>
    </Box>
  );
};

export default React.memo(Header);
