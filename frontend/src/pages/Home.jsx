import { useState, useEffect } from 'react';
import { postService } from '../services/api';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import { useNavigate } from 'react-router-dom';

function Home({ user }) {
  const [posts, setPosts] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingNews, setLoadingNews] = useState(true);
  const [error, setError] = useState('');
  const [editingPost, setEditingPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchPosts();
    fetchNews();
  }, [user, navigate]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await postService.getAll();
      setPosts(data.data || data || []);
    } catch (err) {
      setError('Gagal memuat catatan/artikel.');
    } finally {
      setLoading(false);
    }
  };

  const fetchNews = async () => {
    try {
      setLoadingNews(true);
      const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.cnbcindonesia.com/news/rss');
      const data = await response.json();
      if (data.status === 'ok') {
        setNews(data.items.slice(0, 6)); // Ambil 6 berita terbaru
      }
    } catch (err) {
      console.error('Failed to fetch news', err);
    } finally {
      setLoadingNews(false);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      await postService.create(postData);
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert('Gagal membuat artikel');
    }
  };

  const handleUpdatePost = async (postData) => {
    try {
      await postService.update(editingPost.id, postData);
      setEditingPost(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert('Gagal mengupdate artikel');
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('Yakin ingin menghapus artikel ini?')) {
      try {
        await postService.delete(id);
        fetchPosts();
      } catch (err) {
        console.error(err);
        alert('Gagal menghapus artikel');
      }
    }
  };

  if (!user) return null;

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <div className="glass-container mb-8 text-center" style={{ padding: '4rem 2rem', border: 'none', background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(243,244,246,0.9) 100%)' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', letterSpacing: '-0.04em' }}>Selamat Datang di <span style={{ color: 'var(--color-accent)' }}>artikel.</span></h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>Platform minimalis buat nulis ide-ide brilian lu dan ngikutin berita terbaru dari seluruh dunia, semuanya di satu tempat yang bersih dan nyaman.</p>
        <div className="flex justify-center gap-4">
          <button className="btn btn-primary" onClick={() => window.scrollTo({ top: document.getElementById('buat-artikel').offsetTop - 100, behavior: 'smooth' })}>Tulis Sesuatu</button>
          <button className="btn btn-outline" onClick={() => window.scrollTo({ top: document.getElementById('berita-terkini').offsetTop - 100, behavior: 'smooth' })}>Baca Berita</button>
        </div>
      </div>

      <div className="section-header" id="buat-artikel">
        <h2>Artikel Saya</h2>
        <p>Kelola artikel atau catatan pribadi lu di sini.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <PostForm 
        onSubmit={editingPost ? handleUpdatePost : handleCreatePost} 
        initialData={editingPost}
        onCancel={() => setEditingPost(null)}
      />

      {loading ? (
        <div className="loader mt-4"></div>
      ) : posts.length === 0 ? (
        <div className="text-center" style={{ padding: '4rem 2rem', color: 'var(--text-muted)' }}>
          <p>Belum ada artikel. Bikin artikel pertama lu di atas!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {posts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onEdit={setEditingPost}
              onDelete={handleDeletePost}
            />
          ))}
        </div>
      )}

      {/* BERITA TERKINI SECTION */}
      <div className="mt-8 pt-8" id="berita-terkini" style={{ borderTop: '1px solid var(--border-glass)' }}>
        <div className="section-header">
          <h2>Berita Terkini <span className="gradient-text">CNBC</span></h2>
          <p>Biar tetep update sama info terbaru hari ini.</p>
        </div>
        
        {loadingNews ? (
          <div className="loader mt-4"></div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {news.map((item, idx) => (
              <a href={item.link} target="_blank" rel="noreferrer" key={idx} className="post-card group" style={{ textDecoration: 'none', color: 'inherit', padding: 0, overflow: 'hidden' }}>
                {item.enclosure && item.enclosure.link && (
                  <div 
                    style={{ 
                      height: '180px', 
                      width: '100%',
                      backgroundImage: `url(${item.enclosure.link})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: 'var(--bg-glass)',
                      borderBottom: '1px solid rgba(0,0,0,0.05)'
                    }} 
                  />
                )}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, height: item.enclosure && item.enclosure.link ? 'auto' : '100%' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#EF4444', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                    Berita
                  </div>
                  
                  <h3 className="post-card-title" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{item.title}</h3>
                  <div className="post-card-body" style={{ fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>
                    {item.description.replace(/<[^>]+>/g, '').substring(0, 110)}...
                  </div>
                  
                  <div className="post-card-footer" style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {new Date(item.pubDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary)' }}>
                      CNBC Indonesia
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
