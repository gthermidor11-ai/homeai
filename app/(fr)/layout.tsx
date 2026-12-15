import { SiteLayout } from "@/app/site-layout"

export { metadata, viewport } from "@/app/site-layout"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="fr">{children}</SiteLayout>
}
