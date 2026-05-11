import type { Preview } from "@storybook/react-vite";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    docs: {
      toc: true,
    },
  },
};

export default preview;
