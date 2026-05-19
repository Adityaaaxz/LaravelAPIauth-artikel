function PostCard({ post, onEdit, onDelete }) {
  // Generate a consistent random image ID based on post title/id so it stays the same for each post
  const imageId = (post.id * 15) % 1000;
  
  return (
    <div className="post-card group" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Cover Image */}
      <div 
        style={{ 
          height: '180px', 
          width: '100%',
          backgroundImage: `url(https://picsum.photos/seed/${imageId}/600/400)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: 'var(--bg-glass)',
          borderBottom: '1px solid rgba(0,0,0,0.05)'
        }} 
      />
      
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
          Artikel
        </div>
        
        <h3 className="post-card-title" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{post.title}</h3>
        <div className="post-card-body" style={{ fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>
          {post.body}
        </div>
        
        <div className="post-card-footer" style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {new Date(post.created_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={() => onEdit(post)} 
              className="btn btn-outline"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', borderRadius: '6px' }}
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete(post.id)} 
              className="btn btn-danger"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', borderRadius: '6px' }}
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
