import React from 'react';
import Post from "../Post/Post";

const Index = ({posts, openPost}) => {
    return (
        <div>
            {posts.map((post) => (<Post key={post.id} post={post} openPost={openPost} />))}
        </div>
    );
};

export default Index;