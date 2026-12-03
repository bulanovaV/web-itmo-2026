import React from 'react';

const Index = ({posts}) => {
    return (
        <div>
            {posts.map((post) => (
                <article key={post.id}>
                    <div className="title">{post.title}</div>
                    <div className="body">{post.text}</div>
                    <div className="footer">Comments: {post.comments ? post.comments.length : 0}</div>
                </article>
            ))}
        </div>
    );
};

export default Index;