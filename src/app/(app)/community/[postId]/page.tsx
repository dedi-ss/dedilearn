
import { PostClient } from "./post-client";

export default function PostPage({ params }: { params: { postId: string }}) {
  return (
    <div className="space-y-8">
      <PostClient postId={params.postId} />
    </div>
  );
}
