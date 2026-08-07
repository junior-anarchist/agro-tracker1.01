interface ForumPostProps {
  author: {
    name: string;
    avatar?: string;
    initials?: string;
  };
  category: string;
  title: string;
  content: string;
  timeAgo: string;
  likes: number;
  comments: number;
}

export function ForumPost({ author, category, title, content, timeAgo, likes, comments }: ForumPostProps) {
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-lg hover:-translate-y-0.5 transition-transform duration-200">
      <div className="flex justify-between items-start mb-sm">
        <div className="flex items-center gap-sm">
          {author.avatar ? (
            <img
              src={author.avatar}
              alt={author.name}
              className="w-10 h-10 rounded-full object-cover border border-outline-variant"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold border border-outline-variant">
              {author.initials || author.name.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-label-md text-primary font-semibold">{author.name}</p>
            <p className="font-caption text-on-surface-variant">{timeAgo}</p>
          </div>
        </div>
        <span className="px-sm py-xs bg-surface-container-low text-forest-green-muted font-caption rounded">
          {category}
        </span>
      </div>
      <h3 className="font-h3 text-primary mb-sm mt-md text-lg">{title}</h3>
      <p className="font-body-sm text-on-surface-variant mb-md line-clamp-3">{content}</p>
      <div className="flex items-center gap-lg border-t border-outline-variant pt-sm mt-sm">
        <button className="flex items-center gap-xs text-on-surface-variant hover:text-forest-green-muted transition-colors font-label-md">
          <span className="material-symbols-outlined text-[18px]">thumb_up</span>
          {likes}
        </button>
        <button className="flex items-center gap-xs text-on-surface-variant hover:text-forest-green-muted transition-colors font-label-md">
          <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
          {comments} Comments
        </button>
      </div>
    </div>
  );
}
