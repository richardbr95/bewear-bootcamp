import CardBrandPartners from "./card-brand";

const brandspartner = [
  { image: "/nike-brand.svg", titleBrand: "Nike" },
  { image: "/adidas-brand.svg", titleBrand: "Adidas" },
  { image: "/puma-brand.svg", titleBrand: "Puma" },
  { image: "/nb-brand.svg", titleBrand: "New Balance" },
  { image: "/converse-brand.svg", titleBrand: "Converse" },
  { image: "/polo-brand.svg", titleBrand: "Polo" },
  { image: "/zara-brand.svg", titleBrand: "Zara" },
];

const PartnerBrands = () => {
  return (
    <div className="flex w-full flex-col">
      <h3 className="p-5 text-[16px] font-semibold">Marcas Parceiras</h3>
      <div className="flex w-full gap-10 overflow-x-auto px-5 [&::-webkit-scrollbar]:hidden">
        {brandspartner.map((brand) => (
          <CardBrandPartners
            key={brand.titleBrand}
            imageSrc={brand.image}
            titleBrand={brand.titleBrand}
          />
        ))}
      </div>
    </div>
  );
};

export default PartnerBrands;
