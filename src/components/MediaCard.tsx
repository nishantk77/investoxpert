import Image from "next/image";

type MediaCardProps = {
  image: string;
  badge: string;
  title: string;
  text: string;
  faded?: boolean;
  children?: React.ReactNode;
};

export default function MediaCard({ image, badge, title, text, faded, children }: MediaCardProps) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-lg border border-line bg-white p-3 shadow-card sm:flex-row sm:gap-6 xl:h-[206px]">
      <div className="relative aspect-[246/181] shrink-0 sm:w-[246px] sm:self-center lg:w-[200px] xl:w-[246px]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 640px) 246px, 100vw"
          className="rounded-md object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center *:shrink-0">
        <span className="flex h-[27px] w-[107px] items-center justify-center rounded-[3px] bg-primary text-[10px] font-medium text-white">
          {badge}
        </span>
        <h3 className="mt-[13px] text-[14.8px] font-medium text-black sm:-mr-3">{title}</h3>
        <p
          className={`mt-3.5 min-h-[30px] max-w-[230px] text-[10px] font-light ${
            faded
              ? "bg-linear-to-b from-black from-20% to-black/10 bg-clip-text text-transparent"
              : "text-black"
          }`}
        >
          {text}
        </p>
        <div className="mt-3.5 flex items-center justify-between">
          <span className="text-[9.7px] font-medium text-[#111111]/50">Read more...</span>
          {children}
        </div>
      </div>
    </article>
  );
}
