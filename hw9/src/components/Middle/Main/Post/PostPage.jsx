import React from 'react';
import Post from "../Post/Post";

const PostPage = ({post, openPost, createComment, user}) => {
    return (
        <div>
            <Post post={post} openPost={openPost}/>

            <h3>Comments</h3>
            {post.comments && post.comments.map((comment) => (
                <div key={comment.id}>
                    <div>{comment.user.login}: {comment.text}</div>
                </div>
            ))}
            {user && (
                <form onSubmit={(event) => {
                    event.preventDefault()
                    createComment(post.id, {text: event.target.comment.value, user: user})
                    event.target.reset()
                }}>
                    <textarea name="comment" required/>
                    <input type="submit" value="Write"/>
                </form>
            )}
        </div>
    );
};

export default PostPage;