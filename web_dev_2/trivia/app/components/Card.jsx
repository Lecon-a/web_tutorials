import Image from "next/image";

const Card = (props) => {
  const { cardImage } = props;

  return (
    <div className="flex flex-col rounded-2xl bg-gray-50 gap-2 py-8 px-4 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
      <Image
        className="mx-auto block rounded-2xl sm:mx-0 sm:shrink-0"
        src={cardImage}
        alt="Card image"
        width={100}
        height={100}
      />
      <div className="space-y-2 text-center sm:text-left">
        <div className="space-y-0.5">
          <p className="text-lg font-semibold text-black">TFHS</p>
          <p className="font-medium text-gray-500 font-serif">Created by: Pontip</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
