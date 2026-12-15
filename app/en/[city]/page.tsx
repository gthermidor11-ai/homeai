import CityPage, { cityMetadata, type CityProps } from "@/components/city-page"

export { generateStaticParams } from "@/components/city-page"
export const dynamicParams = false

export function generateMetadata(props: CityProps) {
  return cityMetadata(props, "en")
}

export default function Page({ params }: CityProps) {
  return <CityPage params={params} locale="en" />
}
