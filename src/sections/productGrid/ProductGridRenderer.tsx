import { type SectionConfig } from "../../types/section";

export default function ProductGridStorefront({ section }: { section: SectionConfig }) {
  const { props, style } = section;

  return (
    <div style={{ padding: style.padding, textAlign: style.textAlign }}>
      <h2>{props.title}</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${props.columns}, 1fr)`,
          gap: 20,
          marginTop: 30,
        }}
      >
        {props.products.map((p: any) => (
          <div
            key={p.id}
            style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}
          >
            <div style={{ height: 120, background: "#f3f4f6" }} />
            <h4>{p.name}</h4>
            {props.showPrice && <p>${p.price}</p>}
            {props.showButton && <button>Add to cart</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
