import { Suspense } from "react";
import { Link, useParams } from "react-router";
import { mdxComponents } from "../components/mdx.tsx";
import { Lamp, useTitle } from "../components/ui.tsx";
import { projects } from "../content/projects.ts";
import { findPost, formatDate, postBody, postPath, posts, sectionLane, splitCode } from "../lib/posts.ts";
import NotFound from "./NotFound.tsx";

export default function PostPage() {
  const { section = "", slug = "" } = useParams();
  const post = findPost(section, slug);
  useTitle(post?.title);

  const Body = post ? postBody(post) : null;
  if (!post || !Body) return <NotFound />;

  const at = posts.indexOf(post);
  const newer = at > 0 ? posts[at - 1] : null;
  const older = at < posts.length - 1 ? posts[at + 1] : null;
  const project = projects.find((p) => p.page && p.name.toLowerCase() === post.project.toLowerCase());

  return (
    <article className="section">
      <Link className="text-link back" to="/writing">
        The journal
      </Link>
      <div className="sheet">
        <header className="post-head">
          <p className="kicker">
            <Lamp lane={sectionLane(post.section)} />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.minutes} min read</span>
            {project ? (
              <Link className="text-link" to={`/work/${project.slug}`}>
                {post.project}
              </Link>
            ) : (
              <span>{post.project}</span>
            )}
            {post.repo && (
              <a className="text-link" href={post.repo} rel="noopener noreferrer">
                Code
              </a>
            )}
          </p>
          <h1 className="title">{post.title}</h1>
          <p className="tldr">
            <b>In short. </b>
            {splitCode(post.tldr).map((part, i) => (part.code ? <code key={i}>{part.text}</code> : part.text))}
          </p>
        </header>

        <div className="prose">
          <Suspense fallback={<p className="loading">Loading the post.</p>}>
            <Body components={mdxComponents} />
          </Suspense>
        </div>
      </div>

      <nav className="post-foot" aria-label="More posts">
        {older && (
          <Link to={postPath(older)}>
            <span>Earlier</span>
            <b>{older.title}</b>
          </Link>
        )}
        {newer && (
          <Link className="next" to={postPath(newer)}>
            <span>Later</span>
            <b>{newer.title}</b>
          </Link>
        )}
      </nav>
    </article>
  );
}
