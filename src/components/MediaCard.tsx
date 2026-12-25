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
    <article className="flex h-full flex-col gap-5 rounded-lg border border-line bg-white p-3 shadow-[0_6px_10px_rgba(0,0,0,0.12)] sm:flex-row">
      <div className="relative aspect-[246/181] shrink-0 sm:w-[246px]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 640px) 246px, 100vw"
          className="rounded-md object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <span className="flex h-[26px] w-[107px] items-center justify-center rounded-[3px] bg-primary text-[10px] font-medium text-white">
          {badge}
        </span>
        <h3 className="mt-3 text-[15px] font-medium leading-[22px] text-heading">{title}</h3>
        <p
          className={`mt-2.5 text-[10px] leading-[15px] ${
            faded
              ? "min-h-[45px] bg-linear-to-b from-body/90 to-body/20 bg-clip-text text-transparent"
              : "text-body"
          }`}
        >
          {text}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[10px] text-body/60">Read more...</span>
          {children}
        </div>
      </div>
    </article>
  );
}
