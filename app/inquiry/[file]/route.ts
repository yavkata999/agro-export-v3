import { getProductById, getAllProductPaths } from "@lib/products";

export const dynamic = "force-static";
export const dynamicParams = false;

// One tiny static file per product. General inquiries load no catalogue data.
export function generateStaticParams() {
  return getAllProductPaths().map(({ id }) => ({ file: id + ".json" }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const item = getProductById(file.replace(/\.json$/, ""));
  if (!item || file !== item.id + ".json")
    return new Response(null, { status: 404 });
  const { id, name, category, brand, packaging, images } = item;
  return Response.json({
    id,
    name,
    brand,
    packaging,
    image: images[0],
    path: `/produkti/${category}/${id}`,
  });
}
