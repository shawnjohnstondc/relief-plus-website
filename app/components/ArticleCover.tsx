import Image from "next/image";
import { articleImage } from "@/lib/article-images";

export default function ArticleCover({ path, featured = false }: { path: string; featured?: boolean }) {
  const image = articleImage(path);
  if (!image) return null;

  return (
    <Image
      src={image.src}
      alt={featured ? "" : image.alt}
      width={image.width}
      height={image.height}
      unoptimized
      loading={featured ? "lazy" : "eager"}
      className="h-auto w-full rounded-2xl"
    />
  );
}
