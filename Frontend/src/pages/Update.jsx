
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Update.css';

const Update = () => {
    const postId = new URLSearchParams(window.location.search).get('id');

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [newImage, setNewImage] = useState(null);
    const [preview, setPreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(
                    `http://localhost:3000/imgPosts/${postId}`
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch post');
                }

                const data = await response.json();

                setTitle(data.title);
                setDescription(data.description);
                setImageUrl(data.imageUrl || '');

            } catch (error) {
                console.error(error);
                alert('Unable to load post details.');
            } finally {
                setFetching(false);
            }
        };

        if (postId) fetchPost();
        else setFetching(false);
    }, [postId]);

    const handleImage = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5 MB.');
            e.target.value = '';
            return;
        }

        setNewImage(file);
        setPreview(URL.createObjectURL(file));
    };

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append('title', title);
        formData.append('description', description);

        if (newImage) {
            formData.append('image', newImage);
        }

        try {
            setLoading(true);

            const response = await fetch(
                `http://localhost:3000/update-post/${postId}`,
                {
                    method: 'PATCH',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to update post');
            }

            alert('Post updated successfully!');
            navigate('/');

        } catch (error) {
            console.error(error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return <div className="update-loading">Loading post...</div>;
    }

    if (!postId) {
        return <div className="update-loading">Invalid post ID.</div>;
    }

    return (
        <div className="update-page">

            <div className="update-card">

                <div className="update-header">
                    <div className="update-icon">✎</div>
                    <span className="update-tag">EDIT YOUR CONTENT</span>
                    <h2>Update your post</h2>
                    <p>Make your changes and keep your content fresh.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="update-form-group">
                        <label htmlFor="postTitle">Post Title</label>
                        <input
                            id="postTitle"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter an attractive title..."
                            required
                        />
                    </div>

                    <div className="update-form-group">
                        <label htmlFor="postDescription">Description</label>
                        <textarea
                            id="postDescription"
                            rows="5"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Write something interesting..."
                            required
                        />
                    </div>

                    {/* Existing image or new image preview */}
                    <div className="update-form-group">
                        <label>Post Image</label>

                        {(preview || imageUrl) ? (
                            <div className="update-image-preview">
                                <img
                                    src={preview || imageUrl}
                                    alt="Post preview"
                                />
                            </div>
                        ) : (
                            <p>No image uploaded yet.</p>
                        )}

                        <label htmlFor="updateImage" className="change-image-btn">
                            {newImage ? 'Choose another image' : 'Change Image'}
                        </label>

                        <input
                            id="updateImage"
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleImage}
                            hidden
                        />

                        <small>JPG, PNG or WebP. Maximum 5 MB.</small>
                    </div>

                    <div className="update-actions">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => navigate('/')}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-btn"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : '✓ Save Changes'}
                        </button>
                    </div>

                </form>

                <div className="update-footer">
                    Your changes will be saved to your post.
                </div>

            </div>
        </div>
    );
};

export default Update;
