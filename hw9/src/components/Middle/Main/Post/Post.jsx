import React from 'react';

const Post = ({post, openPost}) => {

    return (
        <article>
            <div className="title">
                <a href="#" onClick={(event) => {
                    event.preventDefault()
                    openPost(post.id)
                }}>{post.title}
                </a>
            </div>
            <div className="body">{post.text}</div>
            <div className="footer">Comments: {post.comments ? post.comments.length : 0}</div>
        </article>
    );
};

export default Post;