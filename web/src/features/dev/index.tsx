import { ActionIcon, Button, Divider, Drawer, Group, Select, Stack, Text, Tooltip } from "@mantine/core";
import { debugAlert } from "./debug/alert";
import { debugContext } from "./debug/context";
import { debugInput } from "./debug/input";
import { debugMenu } from "./debug/menu";
import { debugCustomNotification } from "./debug/notification";
import { debugCircleProgressbar, debugProgressbar } from "./debug/progress";
import { debugTextUI } from "./debug/textui";
import { debugSkillCheck } from "./debug/skillcheck";
import { useState } from "react";
import { debugRadial } from "./debug/radial";
import LibIcon from "../../components/LibIcon";
import { useConfig } from "../../providers/ConfigProvider";
import { WHDR_ACCENTS, WHDR_THEMES } from "../../theme/whdrTheme";

const Dev: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const { whdrTheme, whdrAccent, updateWhdrTheme } = useConfig();

  return (
    <>
      <Tooltip label="Developer drawer" position="bottom">
        <ActionIcon
          onClick={() => setOpened(true)}
          radius="xl"
          variant="filled"
          color="blue"
          sx={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 50,
            height: 50,
            backgroundColor: "var(--primary)",
            boxShadow: "0 0 18px var(--primary-soft)",
          }}
          size="xl"
          mr={50}
          mb={50}
        >
          <LibIcon icon="wrench" fontSize={22} />
        </ActionIcon>
      </Tooltip>

      <Drawer position="left" onClose={() => setOpened(false)} opened={opened} title="WHDR ox_lib Preview" padding="xl">
        <Stack spacing="xs">
          <Select
            label="WHDR Theme (10 Presets)"
            value={whdrTheme}
            data={WHDR_THEMES.map((t) => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1) }))}
            onChange={(val) => val && updateWhdrTheme({ theme: val })}
          />
          <Text size="xs" weight={600} color="dimmed">
            Accent Swatch
          </Text>
          <Group spacing={8}>
            {WHDR_ACCENTS.map((item) => (
              <ActionIcon
                key={item.hex}
                size={28}
                radius="xl"
                title={item.name}
                onClick={() => updateWhdrTheme({ accent: item.hex })}
                sx={{
                  backgroundColor: item.hex,
                  border: whdrAccent === item.hex ? "2px solid #fff" : "1px solid var(--border)",
                }}
              />
            ))}
          </Group>
          <Divider my={4} />
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugInput()}>
            Open input dialog
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugAlert()}>
            Open alert dialog
          </Button>
          <Divider my={4} />
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugContext()}>
            Open context menu
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugMenu()}>
            Open list menu
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugRadial()}>
            Open radial menu
          </Button>
          <Divider my={4} />
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugCustomNotification()}>
            Send notification
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugProgressbar()}>
            Activate progress bar
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugCircleProgressbar()}>
            Activate progress circle
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugTextUI()}>
            Show TextUI
          </Button>
          <Button fullWidth className="whdr-btn-secondary" onClick={() => debugSkillCheck()}>
            Run skill check
          </Button>
        </Stack>
      </Drawer>
    </>
  );
};

export default Dev;
