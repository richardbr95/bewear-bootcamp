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
    <div className="flex w-full max-w-[120px] flex-col items-center gap-4">
      <div className="relative aspect-square min-h-[80px] w-full max-w-[120px] flex-shrink-0">
        <Image
          src={imageSrc}
          alt={titleBrand}
          fill
          className="object-contain"
          sizes="100vw"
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
