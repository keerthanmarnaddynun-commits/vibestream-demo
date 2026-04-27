import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Link as LinkIcon, ShieldAlert } from 'lucide-react'
import { useState } from 'react'

const postsData = {
  1: {
    id: 1,
    title: 'Post 1: Amazing Nature',
    description: 'Check out this short video of a big buck bunny! This video is making rounds on social media.',
    videoUrl: '/videos/video1.mp4',
  },
  2: {
    id: 2,
    title: 'Post 2: Incredible Animation',
    description: 'An awesome scene showing 3D rendering capabilities. Wait until the end!',
    videoUrl: '/videos/video2.mp4',
  }
}

export default function Post() {
  const { id } = useParams()
  const post = postsData[id]
  const [copied, setCopied] = useState(false)

  if (!post) {
    return (
      <div className="container">
        <h2>Post not found</h2>
        <Link to="/" className="back-link">
          <ArrowLeft size={20} /> Back to feed
        </Link>
      </div>
    )
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleForward = () => {
    const encodedUrl = encodeURIComponent(window.location.href)
    window.location.href = `http://localhost:3000/?sourceUrl=${encodedUrl}`
  }

  return (
    <div className="container">
      <div className="post-detail">
        <div>
          <Link to="/" className="back-link">
            <ArrowLeft size={20} /> Back to feed
          </Link>
        </div>

        <div className="glass-card">
          <div className="video-container">
            <video 
              src={post.videoUrl} 
              controls 
              autoPlay 
              className="video-player"
            />
          </div>

          <div className="post-info" style={{ marginTop: '1.5rem' }}>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-description">{post.description}</p>
            
            <div className="actions">
              <button onClick={handleCopyLink} className="btn btn-outline">
                <LinkIcon size={18} />
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              
              <button onClick={handleForward} className="btn btn-danger">
                <ShieldAlert size={18} />
                Forward to BharatShield
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
