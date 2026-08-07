interface Farmer {
  name: string;
  avatar: string;
  location: string;
  timeAgo: string;
}

interface Expert {
  name: string;
  avatar: string;
  title: string;
  organization: string;
}

interface QACardProps {
  farmer: Farmer;
  crop: string;
  questionTitle: string;
  questionBody: string;
  expert: Expert;
  answer: string;
}

export function QACard({
  farmer,
  crop,
  questionTitle,
  questionBody,
  expert,
  answer,
}: QACardProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-component-padding shadow-sm hover:-translate-y-[2px] transition-transform duration-200">
      <div className="flex items-center gap-sm mb-md">
        <img
          alt={`${farmer.name} avatar`}
          className="w-10 h-10 rounded-full object-cover border border-outline-variant"
          src={farmer.avatar}
        />
        <div>
          <p className="font-label-md text-label-md text-on-surface font-semibold">
            {farmer.name}
          </p>
          <p className="text-caption font-caption text-on-surface-variant flex items-center gap-xs">
            <span className="material-symbols-outlined text-[14px]">location_on</span>
            {farmer.location} • {farmer.timeAgo}
          </p>
        </div>
        <span className="ml-auto bg-surface-container-high text-on-surface-variant px-sm py-xs rounded text-[10px] font-bold uppercase tracking-wider">
          {crop}
        </span>
      </div>

      <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
        {questionTitle}
      </h3>
      <p className="text-body-lg font-body-lg text-on-surface-variant mb-md">
        {questionBody}
      </p>

      <hr className="border-outline-variant my-md" />

      <div className="bg-surface-container-low rounded-lg p-md border border-outline-variant">
        <div className="flex items-center gap-sm mb-sm">
          <img
            alt={`${expert.name} avatar`}
            className="w-10 h-10 rounded-full object-cover border-2 border-success"
            src={expert.avatar}
          />
          <div>
            <p className="font-label-md text-label-md text-on-surface font-semibold flex items-center gap-xs">
              {expert.name}
              <span
                className="material-symbols-outlined text-success text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
            </p>
            <p className="text-caption font-caption text-forest-green-muted font-medium">
              {expert.title}, {expert.organization}
            </p>
          </div>
        </div>
        <p className="text-body-md font-body-md text-on-surface">{answer}</p>
      </div>
    </div>
  );
}
