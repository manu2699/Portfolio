import { createSignal, onMount } from "solid-js";
import { HeartIcon } from "@/icons/solid/heart.tsx";
import { ViewIcon } from "@/icons/solid/view";

interface BlogMetricsProps {
  slug: string;
}

export const BlogMetrics = (props: BlogMetricsProps) => {
  const [views, setViews] = createSignal<number | null>(null);
  const [likes, setLikes] = createSignal<number | null>(null);
  const [isLiked, setIsLiked] = createSignal(false);

  const fetchMetrics = async () => {
    try {
      const res = await fetch(`/api/blog-metrics?slug=${props.slug}`);
      const data = await res.json();
      setViews(data.views);
      setLikes(data.likes);
    } catch (e) {
      console.error("Failed to fetch metrics", e);
    }
  };

  const incrementView = async () => {
    try {
      await fetch("/api/blog-metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: props.slug, type: "view" }),
      });
      fetchMetrics(); // Refresh data after increment
    } catch (e) {
      console.error("Failed to increment view", e);
    }
  };

  const handleLike = async () => {
    if (isLiked()) return; // Simple dedupe per session/local

    try {
      setIsLiked(true);
      setLikes((l) => (l !== null ? l + 1 : 1));
      
      const res = await fetch("/api/blog-metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: props.slug, type: "like" }),
      });
      if (res.ok) {
        localStorage.setItem(`liked_${props.slug}`, "true");
      }
    } catch (e) {
      console.error("Failed to send like", e);
    }
  };

  onMount(() => {
    if (localStorage.getItem(`liked_${props.slug}`)) {
      setIsLiked(true);
    }
    incrementView();
  });

  return (
    <div class="flex items-center gap-2 normal-case tracking-normal">
      <span class="inline-flex items-center gap-1.5 px-2 py-1" title="Views">
        <ViewIcon size={16} />
        <span class="font-medium tabular-nums">
          {views() === null ? "…" : views()}
        </span>
        <span class="sr-only">views</span>
      </span>
      <button
        type="button"
        onClick={handleLike}
        disabled={isLiked()}
        aria-pressed={isLiked()}
        aria-label={isLiked() ? "You liked this post" : "Like this post"}
        class="inline-flex items-center gap-1.5 border border-dashed border-border px-2 py-1 transition-colors enabled:cursor-pointer enabled:hover:border-red-400 enabled:hover:text-red-500 disabled:border-red-300/60 disabled:text-red-500"
      >
        <HeartIcon size={16} isLiked={isLiked()} />
        <span class="font-medium tabular-nums">
          {likes() === null ? "…" : likes()}
        </span>
      </button>
    </div>
  );
};
