import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'

const posts = [
  {
    id: 1,
    title: 'Post 1: Amazing Nature',
    description: 'Check out this short video of a big buck bunny!',
    videoUrl: '/videos/video1.mp4',
  },
  {
    id: 2,
    title: 'Post 2: Incredible Animation',
    description: 'An awesome scene showing 3D rendering capabilities.',
    videoUrl: '/videos/video2.mp4',
  }
]

export default function Home() {
  return (
    <div className="container">
      <div className="header">
        <h1>VibeStream Demo</h1>
        <p>A simple social media module</p>
      </div>
      
      <div className="feed">
        {posts.map((post) => (
          <Link to={`/post/${post.id}`} key={post.id} className="glass-card post-card">
            <div className="video-thumbnail-placeholder">
              <Play size={48} opacity={0.5} />
            </div>
            <div>
              <h2 className="post-title">{post.title}</h2>
              <p className="post-description">{post.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
