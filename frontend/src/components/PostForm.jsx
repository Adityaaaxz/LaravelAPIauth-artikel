import { useState, useEffect } from 'react';

function PostForm({ onSubmit, initialData = null, onCancel }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setBody(initialData.body);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ title, body });
      if (!initialData) {
        setTitle('');
        setBody('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-container mb-8">
      <h3>{initialData ? 'Edit Post' : 'Create New Post'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input 
            type="text" 
            className="form-control" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required 
            placeholder="Post title..."
          />
        </div>
        <div className="form-group">
          <label className="form-label">Content</label>
          <textarea 
            className="form-control" 
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required 
            placeholder="Write something..."
          />
        </div>
        <div className="flex gap-4">
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={loading}
          >
            {loading ? 'Saving...' : (initialData ? 'Update Post' : 'Publish Post')}
          </button>
          {initialData && (
            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default PostForm;
