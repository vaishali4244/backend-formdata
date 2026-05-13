import { useState } from "react";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  return (
    <section className="feed">
      <h1>Feed</h1>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post.id} className="feed-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h2>No posts available</h2>
      )}
    </section>
  );
};

export default Feed;
