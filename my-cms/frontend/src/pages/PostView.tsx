import React from 'react';

const PostView: React.FC<{ post: { title: string; content: string } }> = ({ post }) => {
    return (
        <div className="post-view">
            <h1>{post.title}</h1>
            <div className="post-content">{post.content}</div>
        </div>
    );
};

export default PostView;