export default function PhoneMockup({ project, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-[26px] border-[5px] border-ink bg-ink shadow-light ring-1 ring-white/15 ${className}`}
    >
      <div className="overflow-hidden rounded-[20px] bg-paper">
        <img
          src={project.mobileImage}
          alt={project.mobileAlt}
          width={390}
          height={844}
          loading="lazy"
          decoding="async"
          className="block aspect-[390/844] w-full object-cover object-top"
        />
      </div>
    </div>
  );
}
