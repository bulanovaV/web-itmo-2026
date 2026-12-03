import React from 'react';
import Post from "../Post/Post";

const PostPage = ({post, openPost}) => {

    return (
        <div>
            <Post post={post} openPost={openPost}/>

            <h3>Comments</h3>
            {post.comments && post.comments.map((comment) => (
                <div key={comment.id}>
                    <div>{comment.user.login}: {comment.text}</div>
                </div>
            ))}
        </div>
    );
};

export default PostPage;