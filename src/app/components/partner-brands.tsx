import CardBrandPartners from "./card-brand";

interface Brand {
  image: string;
  titleBrand: string;
}

interface PartnerBrandsProps {
  brands: Brand[];
}

function PartnerBrands({ brands }: PartnerBrandsProps) {
  return (
    <div className="flex w-full flex-col">
      <h3 className="p-5 text-[16px] font-semibold">Marcas Parceiras</h3>
      <div className="flex w-full gap-10 overflow-x-auto px-5 [&::-webkit-scrollbar]:hidden">
        {brands.map((brand) => (
          <CardBrandPartners
            key={brand.titleBrand}
            imageSrc={brand.image}
            titleBrand={brand.titleBrand}
          />
        ))}
      </div>
    </div>
  );
}

export default PartnerBrands;
