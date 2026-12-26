
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Feed.css';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:3000/')
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch posts');
                return response.json();
            })
            .then(data => setPosts(data))
            .catch(error => console.error(error));
    }, []);

    const postDelete = (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) {
            return;
        }

        fetch(`http://localhost:3000/delete-post/${id}`, {
            method: 'DELETE'
        })
            .then(response => {
                if (!response.ok) throw new Error('Delete failed');
                return response.json();
            })
            .then(data => {
                console.log('Post deleted:', data);
                setPosts(prev => prev.filter(post => post._id !== id));
            })
            .catch(error => console.error(error));
    };

    const updatePost = (id) => {
        navigate(`/update-post?id=${id}`);
    };

    return (
        <div className="feed-container">

            <div className="feed-header">
                <div>
                    <span className="feed-label">YOUR CONTENT</span>
                    <h1>My Posts</h1>
                    <p>Discover and manage your posts</p>
                </div>

                <button
                    className="create-btn"
                    onClick={() => navigate('/create-post')}
                >
                    + Create Post
                </button>
            </div>

            <div className="feed-grid">

                {posts.length === 0 ? (
                    <div className="empty-posts">
                        <div className="empty-icon">✎</div>
                        <h3>No posts yet!</h3>
                        <p>Start sharing your thoughts with the world.</p>

                        <button
                            className="create-btn"
                            onClick={() => navigate('/create-post')}
                        >
                            Create Your First Post
                        </button>
                    </div>
                ) : (
                    posts.map((post) => (
                        <div className="post-card">

                            <div className="post-top">
                                <span className="post-badge">POST</span>
                                <span className="post-dot">●</span>
                            </div>

                            {/* Image section */}
                            {post.imageUrl && (
                                <div className="post-image-container">
                                    <img
                                        src={post.imageUrl}
                                        alt={post.title}
                                        className="post-image"
                                    />
                                </div>
                            )}

                            <h4 className="post-title">
                                {post.title}
                            </h4>

                            <p className="post-description">
                                {post.description}
                            </p>

                            <div className="post-footer">
                                <button
                                    className="update-btn"
                                    onClick={() => updatePost(post._id)}
                                >
                                    ✎ Update
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => postDelete(post._id)}
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))
                )}

            </div>
        </div>
    );
};

export default Feed;
