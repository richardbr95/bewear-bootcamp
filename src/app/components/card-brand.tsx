import Image from "next/image";
interface CardBrandPartnersProps {
  imageSrc: string;
  titleBrand: string;
}

const CardBrandPartners = ({
  imageSrc,
  titleBrand,
}: CardBrandPartnersProps) => {
  return (
    <div className="flex min-w-[120px] flex-col items-center gap-4">
      <div className="relative h-[120px] w-[120px] flex-shrink-0">
        <Image
          src={imageSrc}
          alt={titleBrand}
          fill
          className="object-contain"
          sizes="120px"
        />
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="truncate text-center text-sm font-medium">
          {titleBrand}
        </h1>
      </div>
    </div>
  );
};

export default CardBrandPartners;
