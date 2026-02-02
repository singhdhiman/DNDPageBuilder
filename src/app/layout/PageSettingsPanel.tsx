import { usePageBuilder } from "../../builder/context/PageBuilderContext";

export default function PageSettingsPanel() {
  const { pageConfig, importConfig } = usePageBuilder();

  const seo = pageConfig.seo;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h4>Page SEO</h4>

      <input
        placeholder="SEO title"
        value={seo.title}
        onChange={(e) =>
          importConfig({
            ...pageConfig,
            seo: { ...seo, title: e.target.value },
          })
        }
      />

      <textarea
        placeholder="SEO description"
        value={seo.description}
        onChange={(e) =>
          importConfig({
            ...pageConfig,
            seo: { ...seo, description: e.target.value },
          })
        }
      />
    </div>
  );
}
