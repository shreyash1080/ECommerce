import React from "react";

// --- TYPES ---
interface Attribute {
  id: number | string;
  attributeName: string;
  attributeValue: string;
}

interface Props {
  attributes?: Attribute[] | null;
}

// --- SMART CATEGORIZATION ---
// This function decides HOW to display an attribute based on its name
const getDisplayType = (name: string): "color" | "badge" | "list" => {
  const n = name.toLowerCase().trim();

  // 1. VISUALS: Colors
  if (n.includes("color") || n.includes("colour") || n.includes("shade")) {
    return "color";
  }

  // 2. CONFIGURATIONS: Things usually displayed in boxes (RAM, Size, Storage)
  if (
    ["size", "ram", "storage", "memory", "capacity", "waist", "length"].includes(n)
  ) {
    return "badge";
  }

  // 3. DETAILS: Everything else (Material, Battery, Processor, Warranty)
  return "list";
};

// --- INLINE STYLES ---
const s = {
  container: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    display: "flex",
    flexDirection: "column" as const,
    gap: "1.5rem", // Space between sections
    marginTop: "1rem",
    marginBottom: "1rem",
    marginLeft: "20px",
  },
  
  // Section Headers
  sectionTitle: {
    fontSize: "0.85rem",
    color: "#878787", // Flipkart-like grey label
    fontWeight: 600,
    textTransform: "uppercase" as const,
    marginBottom: "0.5rem",
    letterSpacing: "0.3px",
  },

  // 1. Color Swatch Section
  colorRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  colorSwatch: (color: string) => ({
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: color.toLowerCase(),
    border: "2px solid #fff",
    boxShadow: "0 0 0 1px #e0e0e0", // Ring effect
    cursor: "default",
  }),
  
  // 2. Badges (RAM/Size boxes)
  badgeRow: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "10px",
  },
  badgeBox: {
    padding: "8px 16px",
    backgroundColor: "#fff",
    border: "1px solid #2874f0", // Flipkart Blue Highlight for selected
    color: "#2874f0",
    borderRadius: "2px", // Boxy look like screenshot
    fontWeight: 600,
    fontSize: "0.9rem",
    minWidth: "40px",
    textAlign: "center" as const,
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  },

  // 3. Highlights / Details List
  detailsContainer: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
    marginTop: "0.5rem",
  },
  detailRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    fontSize: "0.9rem",
    lineHeight: "1.5",
  },
  bullet: {
    color: "#c2c2c2", // Light grey bullet
    fontSize: "1.2rem",
    lineHeight: "1rem",
  },
  detailKey: {
    color: "#878787",
    minWidth: "80px", // Align values nicely
    fontWeight: 500,
  },
  detailValue: {
    color: "#212121",
    fontWeight: 500,
  },
};

const ProductAttributeDisplay: React.FC<Props> = ({ attributes }) => {
  if (!attributes || attributes.length === 0) return null;

  // Group attributes into buckets
  const colorAttrs = attributes.filter((a) => getDisplayType(a.attributeName) === "color");
  const badgeAttrs = attributes.filter((a) => getDisplayType(a.attributeName) === "badge");
  const listAttrs = attributes.filter((a) => getDisplayType(a.attributeName) === "list");

  return (
    <div style={s.container}>
      
      {/* 1. COLORS (Visual Swatches) */}
      {colorAttrs.length > 0 && (
        <div>
          <div style={s.sectionTitle}>Color</div>
          <div style={s.colorRow}>
            {colorAttrs.map((attr) => (
              <div key={attr.id} title={attr.attributeValue} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* Try to render color, fallback to text if invalid CSS color */}
                <div style={s.colorSwatch(attr.attributeValue)} />
                <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{attr.attributeValue}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. BADGES (Size, RAM, Storage - "Box" style) */}
      {badgeAttrs.length > 0 && (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {badgeAttrs.map((attr) => (
            <div key={attr.id}>
              <div style={s.sectionTitle}>{attr.attributeName}</div>
              <div style={s.badgeRow}>
                <div style={s.badgeBox}>
                  {attr.attributeValue}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. HIGHLIGHTS (Technical specs list) */}
      {listAttrs.length > 0 && (
        <div>
          <div style={s.sectionTitle}>Highlights</div>
          <div style={s.detailsContainer}>
            {listAttrs.map((attr) => (
              <div key={attr.id} style={s.detailRow}>
                {/* Bullet Point Style */}
                <span style={s.bullet}>•</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={s.detailValue}>{attr.attributeValue}</span>
                  <span style={{ color: '#878787' }}>({attr.attributeName})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductAttributeDisplay;