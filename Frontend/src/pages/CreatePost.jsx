
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatePost.css';

const CreatePost = () => {
    const navigate = useNavigate();

    const [preview, setPreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState('');

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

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

        setPreview(URL.createObjectURL(file));
        setFileName(file.name);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        if (!formData.get('image')?.size) {
            alert('Please upload an image.');
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                'http://localhost:3000/create-post',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to create post');
            }

            alert('Your post was published successfully!');
            navigate('/');

        } catch (error) {
            console.error(error);
            alert(error.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-page">

            <div className="create-wrapper">

                <div className="create-heading">
                    <span className="create-tag">SHARE YOUR STORY</span>
                    <h1>Create a post</h1>
                    <p>
                        Share your ideas, photos and stories with everyone.
                    </p>
                </div>

                <form className="create-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="title">Post title</label>
                        <input
                            id="title"
                            type="text"
                            name="title"
                            placeholder="Give your post a title"
                            maxLength="100"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows="5"
                            maxLength="1000"
                            placeholder="What would you like to share?"
                            required
                        />
                        <small>Tell your story in a few words.</small>
                    </div>

                    <div className="form-group">
                        <label>Cover image</label>

                        <label className="upload-box" htmlFor="image">
                            {preview ? (
                                <div className="preview-wrapper">
                                    <img
                                        src={preview}
                                        alt="Selected preview"
                                        className="preview-image"
                                    />
                                    <div className="preview-overlay">
                                        <span>Change image</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="upload-content">
                                    <div className="upload-icon">↑</div>
                                    <h4>Click to upload an image</h4>
                                    <p>JPG, PNG or WebP · Maximum 5 MB</p>
                                </div>
                            )}
                        </label>

                        <input
                            id="image"
                            type="file"
                            name="image"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImage}
                            required
                            hidden
                        />

                        {fileName && (
                            <div className="selected-file">
                                <span>✓ {fileName}</span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPreview('');
                                        setFileName('');
                                        document.getElementById('image').value = '';
                                    }}
                                >
                                    Remove
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate('/')}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="publish-button"
                            disabled={loading}
                        >
                            {loading ? 'Publishing...' : 'Publish Post →'}
                        </button>
                    </div>

                </form>

                <p className="create-footer">
                    Your post will be visible in your feed after publishing.
                </p>

            </div>
        </div>
    );
};

export default CreatePost;
