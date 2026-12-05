import { useEffect, useState } from "react";
import { MessageSquare, Send } from "lucide-react";

import { commentService } from "../services/commentService";
import type { TicketComment } from "../types/comment";

interface Props {
  ticketId: string;
}

export default function TicketComments({ ticketId }: Props) {
  const [comments, setComments] = useState<TicketComment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [author, setAuthor] = useState("Support Agent");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadComments = async () => {
      try {
        setLoading(true);
        const data = await commentService.getComments(ticketId);
        setComments(data);
      } catch (err) {
        console.error("Failed to load comments:", err);
        setError("Unable to load comments.");
      } finally {
        setLoading(false);
      }
    };

    loadComments();
  }, [ticketId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!commentText.trim() || !author.trim()) return;

    try {
      setSaving(true);
      setError("");

      const newComment = await commentService.addComment(ticketId, {
        commentText: commentText.trim(),
        author: author.trim(),
      });

      setComments((previous) => [...previous, newComment]);
      setCommentText("");
    } catch (err) {
      console.error("Failed to add comment:", err);
      setError("Unable to add comment. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="content-card ticket-comments">
      <div className="content-card-header">
        <h2>
          <MessageSquare size={18} /> Comments ({comments.length})
        </h2>
      </div>

      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Author</label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label>Add a comment</label>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write your comment..."
            rows={4}
            maxLength={2000}
            required
          />
          <small>{commentText.length}/2000</small>
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={saving || !commentText.trim() || !author.trim()}
        >
          <Send size={15} />
          {saving ? "Sending..." : "Add Comment"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p className="loading-message">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="empty-message">No comments yet.</p>
      ) : (
        <div className="comment-list">
          {comments.map((comment) => (
            <article className="comment-item" key={comment.id}>
              <div className="comment-header">
                <strong>{comment.author}</strong>
                <span>
                  {new Date(comment.createdAt).toLocaleString()}
                </span>
              </div>
              <p>{comment.commentText}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}