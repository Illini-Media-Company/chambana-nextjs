import Image from "next/image";

function ArticleImage({ value }) {
  const src = value.asset?.url;
  const dimensions = value.asset?.metadata?.dimensions;

  if (!src || !dimensions?.width || !dimensions?.height) {
    return null;
  }

  return (
    <Image
      src={src}
      alt={value.alt || ""}
      width={dimensions.width}
      height={dimensions.height}
      sizes="(max-width: 768px) 100vw, 900px"
      style={{
        maxWidth: "100%",
        height: "auto",
      }}
    />
  );
}

const PortableTextComponents = {
  types: {
    image: ArticleImage,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
};

export default PortableTextComponents;