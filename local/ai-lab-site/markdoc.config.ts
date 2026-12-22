import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    BenchmarkTable: {
      render: component('./src/components/BenchmarkTable.astro'),
      attributes: {
        id: { type: String, required: true },
      },
    },
    ToolCard: {
      render: component('./src/components/ToolCard.astro'),
      attributes: {
        id: { type: String, required: true },
      },
    },
  },
});
