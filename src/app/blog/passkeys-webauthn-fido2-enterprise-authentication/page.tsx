import BlogPostPage, { generateMetadata as getBlogMetadata } from "../[slug]/BlogPostDetailPage";

export const dynamic = "force-dynamic";

const SLUG = "passkeys-webauthn-fido2-enterprise-authentication";

export async function generateMetadata() {
  return getBlogMetadata({ params: Promise.resolve({ slug: SLUG }) });
}

export default function Page() {
  return <BlogPostPage params={Promise.resolve({ slug: SLUG })} />;
}
