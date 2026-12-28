export default function PhoneMockup({ project, className = '', priority = false }) {
  return (
    <div
      className={`overflow-hidden rounded-[26px] border-[5px] border-ink bg-ink shadow-light ring-1 ring-white/15 ${className}`}
    >
      <div className="overflow-hidden rounded-[20px] bg-paper">
        <img
          src={project.mobileImage}
          srcSet={
            project.mobileImageSmall
              ? `${project.mobileImageSmall} 480w, ${project.mobileImage} 780w`
              : undefined
          }
          sizes="(min-width: 640px) 238px, 214px"
          alt={project.mobileAlt}
          width={390}
          height={844}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className="block aspect-[390/844] w-full object-cover object-top"
        />
      </div>
    </div>
  );
}
