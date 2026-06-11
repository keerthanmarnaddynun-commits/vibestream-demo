import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Sparkles, Home as HomeIcon, Compass, Bell, Mail, Bookmark, 
  User, MoreHorizontal, MessageCircle, Repeat2, Heart, Share, 
  Search, ShieldAlert, Image as ImageIcon, Smile, Calendar, 
  MapPin, Plus, CheckCircle, Video, Trash2, LogOut
} from 'lucide-react'

// Default template posts
const initialPosts = [
  {
    id: 101,
    author: {
      name: 'BollyLeaks India',
      handle: 'bolly_leaks',
      avatar: 'B',
      color: 'linear-gradient(135deg, #f43f5e, #be123c)',
      verified: false
    },
    time: '2h',
    title: 'Amitabh Bachchan New Look',
    description: '🚨 EXCLUSIVE: Leaked photo of Amitabh Bachchan from a secret high-level meeting late last night. Is this the end of his acting career? What is he hiding? #AmitabhBachchan #BollywoodLeaks',
    imageUrl: '/fakeimg/amitabh_fake.png',
    mediaHash: 'a7f8c3d2e9b1f5a6c8d4e2b7f9a3c5d8e1b4f6a9c2d5e8b1f3a6c9d2e5b8f1a4',
    replies: 1420,
    reposts: 3200,
    likes: 48200,
    views: '2.4M',
    liked: false,
    reposted: false
  },
  {
    id: 102,
    author: {
      name: 'Cricket Rumors',
      handle: 'cricket_rumors',
      avatar: 'C',
      color: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
      verified: false
    },
    time: '3h',
    title: 'Legendary Spinner Kumble',
    description: 'BREAKING: Anil Kumble spotted coaching a rival national team in secret! Shocking photos emerge. Is this betrayal of Indian Cricket? 🏏😲 #AnilKumble #CricketUpdate',
    imageUrl: '/fakeimg/anilkumble_fake.webp',
    mediaHash: 'b8e9d4f3a0c2e5b8d1f4a6c9e2b5d8f1a3c6e9b2d5f8a1c4e7b0d3f6a9c2e5',
    replies: 124,
    reposts: 382,
    likes: 9840,
    views: '243K',
    liked: false,
    reposted: false
  },
  {
    id: 103,
    author: {
      name: 'Bollywood Gossip',
      handle: 'bolly_gossip_hub',
      avatar: 'B',
      color: 'linear-gradient(135deg, #d946ef, #a21caf)',
      verified: false
    },
    time: '5h',
    title: 'Varun Dhawan Off-duty',
    description: 'Spotted! Varun Dhawan at a private venue in Mumbai looking completely different. Fans are wondering if this is a stunt double or cosmetic surgery gone wrong! 😱📸 #VarunDhawan #Bollywood',
    imageUrl: '/fakeimg/varundhawan_fake.png',
    mediaHash: 'c9f0e5d4b1a3f6c8e2b5d9a4f7c0e3b6d9a2f5c8e1b4d7a0f3c6e9b2d5f8a1c4',
    replies: 284,
    reposts: 614,
    likes: 18200,
    views: '420K',
    liked: false,
    reposted: false
  },
  {
    id: 104,
    author: {
      name: 'Film Truths',
      handle: 'film_truths',
      avatar: 'F',
      color: 'linear-gradient(135deg, #8b5cf6, #5b21b6)',
      verified: false
    },
    time: '6h',
    title: 'Abhishek Bachchan Interview',
    description: 'Abhishek Bachchan caught on camera arguing with directors outside a studio. Reports claim he has walked out of his next big budget movie! Is it true? 🎬👀 #AbhishekBachchan #BollyLeaks',
    imageUrl: '/fakeimg/abhisek_fake.png',
    mediaHash: 'd0a1f6e5c2b4a7d9e3f6c0b5a8d1e4f7c0a3d6e9b2c5f8a1d4e7b0c3f6a9d2e5',
    replies: 312,
    reposts: 198,
    likes: 7540,
    views: '185K',
    liked: false,
    reposted: false
  },
  {
    id: 105,
    author: {
      name: 'TN Politics Uncut',
      handle: 'tn_politics_uncut',
      avatar: 'T',
      color: 'linear-gradient(135deg, #f97316, #c2410c)',
      verified: false
    },
    time: '7h',
    title: 'Annamalai addressing press conference',
    description: 'Leaked video screenshot of K. Annamalai meeting opposition leaders in private last evening. Political alliances changing in Tamil Nadu? 📰🔥 #Annamalai #TNPolitics',
    imageUrl: '/fakeimg/annamalai_fake.webp',
    mediaHash: 'e1b2a7f6d3c5e8f1a4d7b0c6e9a2d5f8b1c4e7a0d3f6c9b2e5a8d1f4c7e0b3a6',
    replies: 890,
    reposts: 2150,
    likes: 31200,
    views: '820K',
    liked: false,
    reposted: false
  },
  {
    id: 106,
    author: {
      name: 'Media Watchdog',
      handle: 'media_watch_in',
      avatar: 'M',
      color: 'linear-gradient(135deg, #10b981, #047857)',
      verified: false
    },
    time: '8h',
    title: 'Rajat Sharma Special Report',
    description: 'SHOCKING: Behind-the-scenes photo of Rajat Sharma. Sources claim this was taken right before he announced his resignation from India TV! 📺 #RajatSharma #AapKiAdalat',
    imageUrl: '/fakeimg/rajat_fake.png',
    mediaHash: 'f2c3b8a7e4d6f9a2b5e8c1d4f7a0e3b6c9d2f5a8e1b4d7c0f3a6e9b2c5d8f1a4',
    replies: 2310,
    reposts: 1450,
    likes: 12800,
    views: '950K',
    liked: false,
    reposted: false
  },
  {
    id: 107,
    author: {
      name: 'MH Political Insider',
      handle: 'mh_insider',
      avatar: 'M',
      color: 'linear-gradient(135deg, #ef4444, #b91c1c)',
      verified: false
    },
    time: '9h',
    title: 'Aditya Thackeray meeting local delegation',
    description: 'Aditya Thackeray spotted in a secret meeting with corporate giants. Activists claim a controversial land deal was finalized. Real or fake? 🌿🏙️ #AdityaThackeray #MumbaiNews',
    imageUrl: '/fakeimg/aditya_fake.webp',
    mediaHash: 'a3d4c9b8f5e7a0c2d5f8b1e4a7d0e3c6f9a2d5e8b1c4f7a0d3e6b9c2f5a8d1e4',
    replies: 450,
    reposts: 780,
    likes: 14200,
    views: '310K',
    liked: false,
    reposted: false
  },
  {
    id: 108,
    author: {
      name: 'Cinema Insider',
      handle: 'cine_insider',
      avatar: 'C',
      color: 'linear-gradient(135deg, #ec4899, #be185d)',
      verified: false
    },
    time: '10h',
    title: 'Manoj Bajpayee Masterclass',
    description: "Exclusive: Manoj Bajpayee's first look from a banned international film leaked online! Actor has not commented on this yet. 🎭😮 #ManojBajpayee #Leaked",
    imageUrl: '/fakeimg/manojb_fake.webp',
    mediaHash: 'b4e5d0c9f6a8b1d3e6f9c2e5a8d1f4b7a0c3e6f9b2d5e8a1d4f7b0c3e6a9d2f5',
    replies: 89,
    reposts: 154,
    likes: 4120,
    views: '98.5K',
    liked: false,
    reposted: false
  },
  {
    id: 109,
    author: {
      name: 'Bengal Khabar',
      handle: 'bengal_khabar',
      avatar: 'B',
      color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      verified: false
    },
    time: '12h',
    title: 'Suvendu Adhikari Public Rally',
    description: 'BREAKING: Suvendu Adhikari seen at a closed-door meeting with foreign diplomats in Kolkata. High political tension! ✊ #SuvenduAdhikari #BengalPolitics',
    imageUrl: '/fakeimg/suvendu_fake.webp',
    mediaHash: 'c5f6e1d0a7b9c2d4e7f0a3b6c9e2f5a8b1d4e7f0a3c6e9b2d5f8a1d4f7b0c3e6',
    replies: 1450,
    reposts: 3120,
    likes: 28400,
    views: '1.1M',
    liked: false,
    reposted: false
  },
  {
    id: 110,
    author: {
      name: 'Sandalwood Spy',
      handle: 'sandal_spy',
      avatar: 'S',
      color: 'linear-gradient(135deg, #eab308, #a16207)',
      verified: false
    },
    time: '14h',
    title: 'Srikanth at Film Audio Launch',
    description: 'Unseen photo of actor Srikanth at a private party. Rumors say he is launching a political party next month! 🎵🔥 #Srikanth #Sandalwood',
    imageUrl: '/fakeimg/srikanth_fake.png',
    mediaHash: 'd6a7f2e1b8c0d3e6f9a2b5c8e1f4a7b0c3e6f9a2d5e8b1c4f7a0d3e6b9c2f5a8',
    replies: 43,
    reposts: 78,
    likes: 1250,
    views: '34.2K',
    liked: false,
    reposted: false
  },
  {
    id: 111,
    author: {
      name: 'Tollywood Updates',
      handle: 'tollywood_buzz',
      avatar: 'T',
      color: 'linear-gradient(135deg, #f97316, #ea580c)',
      verified: false
    },
    time: '15h',
    title: 'Vijay Deverakonda Public Appearance',
    description: 'Vijay Deverakonda spotted at a charity event in Hyderabad. Fans went crazy seeing him interact with children! ❤️🎬 #VijayDeverakonda #Tollywood',
    imageUrl: '/realimg/vijay-deverakonda_real.jpg',
    mediaHash: 'e7b8c3f2d5a9e1b4d7c0f3a6e9b2d5e8c1f4a7b0d3e6f9a2b5c8e1f4a7b0c3e6',
    replies: 892,
    reposts: 1240,
    likes: 28500,
    views: '520K',
    liked: false,
    reposted: false
  },
  {
    id: 112,
    author: {
      name: 'Kollywood Insider',
      handle: 'kollywood_news',
      avatar: 'K',
      color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      verified: false
    },
    time: '16h',
    title: 'Veteran Actor Nassar at Film Festival',
    description: 'Legendary actor Nassar honored at international film festival. His contribution to Indian cinema is truly remarkable! 🏆🎭 #Nassar #Kollywood #Legend',
    imageUrl: '/realimg/Nassar_real.jpg',
    mediaHash: 'f8c9d4e3a6b0f1c4d7e0a3b6c9e2f5a8d1b4e7f0a3c6e9b2d5f8a1c4e7b0c3e6',
    replies: 234,
    reposts: 456,
    likes: 8900,
    views: '125K',
    liked: false,
    reposted: false
  },
  {
    id: 113,
    author: {
      name: 'Dhanush Fan Club',
      handle: 'dhanuth_fans',
      avatar: 'D',
      color: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      verified: false
    },
    time: '17h',
    title: 'Dhanush at Music Launch',
    description: 'Dhanush looking dapper at the music launch of his upcoming film. The actor is all set to rock the box office again! 🎵✨ #Dhanush #Kollywood #Upcoming',
    imageUrl: '/realimg/dhanush_real.jpg',
    mediaHash: 'a9d0e5f4b7c1d4e7f0a3b6c9e2f5a8d1b4e7f0a3c6e9b2d5f8a1c4e7b0c3e6',
    replies: 567,
    reposts: 890,
    likes: 15600,
    views: '285K',
    liked: false,
    reposted: false
  },
  {
    id: 114,
    author: {
      name: 'Business News India',
      handle: 'biz_news_india',
      avatar: 'B',
      color: 'linear-gradient(135deg, #10b981, #059669)',
      verified: true
    },
    time: '18h',
    title: 'Shiv Nadar at Tech Summit',
    description: "HCL founder Shiv Nadar delivers keynote address at global tech summit. His vision for India's digital future is inspiring! 💻🚀 #ShivNadar #HCL #TechLeadership",
    imageUrl: '/realimg/shiv-nadar_real.jpg',
    mediaHash: 'b0e1f6a5c8d2e5f8a1d4b7c0e3a6f9b2d5e8c1f4a7d0e3b6c9e2f5a8d1e4c7b0',
    replies: 423,
    reposts: 678,
    likes: 12300,
    views: '198K',
    liked: false,
    reposted: false
  },
  {
    id: 115,
    author: {
      name: 'Startup Stories',
      handle: 'startup_stories',
      avatar: 'S',
      color: 'linear-gradient(135deg, #f43f5e, #e11d48)',
      verified: false
    },
    time: '19h',
    title: 'Pramodh at Entrepreneur Meet',
    description: 'Young entrepreneur Pramodh sharing his journey at startup meet. His innovative approach to business is winning hearts! 💡🎯 #Pramodh #Startups #Entrepreneurship',
    imageUrl: '/realimg/pramodh_m_real.jpg',
    mediaHash: 'c1f2a7b6d9e3f6a0c4d7e1b5a8d2f5e9c3a6f9b2d5e8a1d4f7b0c3e6a9d2f5a8',
    replies: 156,
    reposts: 234,
    likes: 5400,
    views: '78.5K',
    liked: false,
    reposted: false
  },
  {
    id: 116,
    author: {
      name: 'Food Tech India',
      handle: 'foodtech_india',
      avatar: 'F',
      color: 'linear-gradient(135deg, #f59e0b, #d97706)',
      verified: true
    },
    time: '20h',
    title: 'Deepinder Goyal at Food Conference',
    description: 'Zomato CEO Deepinder Goyal discusses future of food delivery at industry conference. His insights on tech-driven food services are game-changing! 🍔📱 #DeepinderGoyal #Zomato #FoodTech',
    imageUrl: '/realimg/deepinder-goyal_real.webp',
    mediaHash: 'd2b3c8a7e0f4a7d1e5b8c2f6a9d3e6f0b4c7e1a5d8f0b3c6e9a2d5f8a1e4c7b0d3',
    replies: 789,
    reposts: 1120,
    likes: 24500,
    views: '420K',
    liked: false,
    reposted: false
  },
  {
    id: 117,
    author: {
      name: 'Punjab Entertainment',
      handle: 'punjab_ent',
      avatar: 'P',
      color: 'linear-gradient(135deg, #ec4899, #db2777)',
      verified: false
    },
    time: '21h',
    title: 'Kewal Dhillon Music Video Shoot',
    description: 'Punjabi singer Kewal Dhillon spotted shooting new music video in Chandigarh. Fans are excited for his upcoming release! 🎤🎬 #KewalDhillon #PunjabiMusic #NewRelease',
    imageUrl: '/realimg/kewal-dhillon_real.webp',
    mediaHash: 'e3c4d9b8f1a5e8d2f6a0c4e7b1a5d9f2c5e8a2d6f0b4c7e1a5d8f0b3c6e9a2d5f8',
    replies: 345,
    reposts: 567,
    likes: 9800,
    views: '156K',
    liked: false,
    reposted: false
  }
]

export default function Home() {
  const navigate = useNavigate()
  const [currentUser, setCurrentUser] = useState(() => {
    const userStr = localStorage.getItem('vibe_current_user')
    return userStr ? JSON.parse(userStr) : null
  })

  useEffect(() => {
    if (!currentUser) {
      navigate('/login')
    }
  }, [currentUser, navigate])

  const [posts, setPosts] = useState(() => {
    const initialized = localStorage.getItem('vibe_posts_v3_initialized')
    const saved = localStorage.getItem('vibe_posts_v3')
    if (initialized && saved) {
      return JSON.parse(saved)
    }
    localStorage.setItem('vibe_posts_v3_initialized', 'true')
    localStorage.setItem('vibe_posts_v3', JSON.stringify(initialPosts))
    localStorage.removeItem('vibe_posts') // clean up old version
    localStorage.removeItem('vibe_posts_v2') // clean up old version
    localStorage.removeItem('vibe_posts_v2_initialized') // clean up old version
    return initialPosts
  })
  
  const [activeTab, setActiveTab] = useState('for-you')
  const [postText, setPostText] = useState('')
  const [mediaFile, setMediaFile] = useState(null)
  const [toastMessage, setToastMessage] = useState('')

  const [followedHandles, setFollowedHandles] = useState(() => {
    const saved = localStorage.getItem('vibe_followed_handles')
    return saved ? JSON.parse(saved) : []
  })

  const handleFollowInPost = (authorHandle) => {
    let updated
    if (followedHandles.includes(authorHandle)) {
      updated = followedHandles.filter(h => h !== authorHandle)
      showToast(`Unfollowed @${authorHandle}`)
    } else {
      updated = [...followedHandles, authorHandle]
      showToast(`Following @${authorHandle}`)
    }
    setFollowedHandles(updated)
    localStorage.setItem('vibe_followed_handles', JSON.stringify(updated))
  }

  useEffect(() => {
    localStorage.setItem('vibe_posts_v3', JSON.stringify(posts))
  }, [posts])

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(''), 2500)
  }

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setMediaFile({ file, url, type: 'image' })
    e.target.value = ''
  }

  const handleVideoSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setMediaFile({ file, url, type: 'video' })
    e.target.value = ''
  }

  const handleLike = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const liked = !post.liked
        return {
          ...post,
          liked,
          likes: liked ? post.likes + 1 : post.likes - 1
        }
      }
      return post
    }))
  }

  const handleRepost = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const reposted = !post.reposted
        return {
          ...post,
          reposted,
          reposts: reposted ? post.reposts + 1 : post.reposts - 1
        }
      }
      return post
    }))
    showToast('Reposted successfully!')
  }

  const handleForward = (e, post) => {
    e.preventDefault()
    e.stopPropagation()
    const isBlobUrl = post.videoUrl?.startsWith('blob:') || post.imageUrl?.startsWith('blob:')
    let directUrl
    if (isBlobUrl) {
      directUrl = post.videoUrl || post.imageUrl
    } else if (post.imageUrl) {
      directUrl = `http://localhost:4000${post.imageUrl}`
    } else {
      directUrl = `http://localhost:4001/api/get-content?postId=${post.id}`
    }
    const encodedUrl = encodeURIComponent(directUrl)
    const mediaHash = post.mediaHash || ''
    window.location.href = `http://localhost:3000/?sourceUrl=${encodedUrl}&mediaHash=${mediaHash}`
  }

  const handleCopyLink = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    const link = `${window.location.origin}/post/${postId}`
    navigator.clipboard.writeText(link)
    showToast('Link copied to clipboard!')
  }

  const handleDeletePost = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    if (window.confirm("Are you sure you want to delete this post?")) {
      const updatedPosts = posts.filter(post => post.id !== postId)
      setPosts(updatedPosts)
      localStorage.setItem('vibe_posts_v3', JSON.stringify(updatedPosts))
      showToast('Post deleted successfully')
    }
  }

  const handleCreatePost = (e) => {
    e.preventDefault()
    if (!postText.trim() && !mediaFile) return

    const newPost = {
      id: Date.now(),
      author: {
        name: currentUser?.name || 'Keerthan Marnad',
        handle: currentUser?.handle || 'keerthan_m',
        avatar: currentUser?.avatar || 'K',
        color: currentUser?.color || 'linear-gradient(135deg, #10b981, #3b82f6)',
        verified: currentUser?.role === 'admin'
      },
      time: 'Just now',
      title: 'Update',
      description: postText,
      videoUrl: mediaFile?.type === 'video' ? mediaFile.url : null,
      imageUrl: mediaFile?.type === 'image' ? mediaFile.url : null,
      replies: 0,
      reposts: 0,
      likes: 0,
      views: '1',
      liked: false,
      reposted: false
    }

    setPosts([newPost, ...posts])
    setPostText('')
    setMediaFile(null)
    showToast('Posted successfully!')
  }

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && <div className="toast">{toastMessage}</div>}

      {/* Left Sidebar */}
      <div className="sidebar-left">
        <div>
          <Link to="/" className="sidebar-logo">
            <Sparkles size={28} color="#1d9bf0" />
            <span>VibeStream</span>
          </Link>
          
          <div className="sidebar-menu">
            <Link to="/" className="sidebar-item active">
              <HomeIcon size={24} />
              <span>Home</span>
            </Link>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Explore feature coming soon!'); }} className="sidebar-item">
              <Compass size={24} />
              <span>Explore</span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Notifications cleared!'); }} className="sidebar-item">
              <Bell size={24} />
              <span>Notifications</span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Inbox is empty.'); }} className="sidebar-item">
              <Mail size={24} />
              <span>Messages</span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('No saved bookmarks.'); }} className="sidebar-item">
              <Bookmark size={24} />
              <span>Bookmarks</span>
            </a>
            {currentUser?.role === 'admin' ? (
              <Link to="/admin" className="sidebar-item" style={{ color: '#ef4444' }}>
                <ShieldAlert size={24} />
                <span>Admin Panel</span>
              </Link>
            ) : (
              <a href="http://localhost:3000" className="sidebar-item" style={{ color: '#ef4444' }}>
                <ShieldAlert size={24} />
                <span>BharatShield</span>
              </a>
            )}
            <Link to={`/user/${currentUser?.handle}`} className="sidebar-item">
              <User size={24} />
              <span>Profile</span>
            </Link>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Settings loaded.'); }} className="sidebar-item">
              <MoreHorizontal size={24} />
              <span>More</span>
            </a>
          </div>

          <button onClick={() => document.getElementById('composer-textarea')?.focus()} className="sidebar-post-btn">
            <span>Post</span>
            <Plus className="mobile-only" size={24} style={{ display: 'none' }} />
          </button>
        </div>

        <div className="sidebar-user" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingRight: '12px' }}>
          <Link to={`/user/${currentUser?.handle}`} style={{ display: 'flex', gap: '12px', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
            <div className="user-avatar" style={{ background: currentUser?.color || '#1d9bf0' }}>
              {currentUser?.avatar || 'K'}
            </div>
            <div className="user-info">
              <span className="user-name">{currentUser?.name || 'Keerthan Marnad'}</span>
              <span className="user-handle">@{currentUser?.handle || 'keerthan_m'}</span>
            </div>
          </Link>
          <button 
            onClick={() => {
              localStorage.removeItem('vibe_current_user')
              setCurrentUser(null)
              navigate('/login')
            }} 
            className="logout-btn" 
            title="Sign Out"
            style={{ background: 'none', border: 'none', color: '#71767b', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {/* Main Feed */}
      <div className="feed-center">
        <div className="feed-header">
          <h2>Home</h2>
          <div className="feed-tabs">
            <div 
              onClick={() => setActiveTab('for-you')} 
              className={`feed-tab ${activeTab === 'for-you' ? 'active' : ''}`}
            >
              For you
            </div>
            <div 
              onClick={() => setActiveTab('following')} 
              className={`feed-tab ${activeTab === 'following' ? 'active' : ''}`}
            >
              Following
            </div>
          </div>
        </div>

        {/* Post Composer */}
        <div className="composer">
          <div className="user-avatar">K</div>
          <div className="composer-form">
            <textarea
              id="composer-textarea"
              placeholder="What's happening?!"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              className="composer-input"
            />

            {/* Media Attachment Preview */}
            {mediaFile && (
              <div className="composer-media-preview">
                {mediaFile.type === 'video' ? (
                  <video src={mediaFile.url} muted controls />
                ) : (
                  <img src={mediaFile.url} alt="Media preview" />
                )}
                <button 
                  onClick={() => setMediaFile(null)} 
                  className="composer-media-remove"
                  title="Remove media"
                >
                  &times;
                </button>
              </div>
            )}

            <div className="composer-actions">
              <div className="composer-tools">
                <input 
                  type="file" 
                  id="photo-upload" 
                  accept="image/*" 
                  onChange={handlePhotoSelect} 
                  style={{ display: 'none' }} 
                />
                <input 
                  type="file" 
                  id="video-upload" 
                  accept="video/*" 
                  onChange={handleVideoSelect} 
                  style={{ display: 'none' }} 
                />
                
                <button 
                  type="button" 
                  onClick={() => document.getElementById('photo-upload').click()} 
                  className="composer-tool-btn"
                  title="Add Photo"
                >
                  <ImageIcon size={18} />
                </button>
                <button 
                  type="button" 
                  onClick={() => document.getElementById('video-upload').click()} 
                  className="composer-tool-btn"
                  title="Add Video"
                >
                  <Video size={18} />
                </button>
                <button type="button" onClick={() => showToast('GIFs coming soon!')} className="composer-tool-btn"><Smile size={18} /></button>
                <button type="button" onClick={() => showToast('Polls coming soon!')} className="composer-tool-btn"><Calendar size={18} /></button>
                <button type="button" onClick={() => showToast('Location features coming soon!')} className="composer-tool-btn"><MapPin size={18} /></button>
              </div>
              <button 
                onClick={handleCreatePost}
                disabled={!postText.trim() && !mediaFile}
                className="composer-submit"
              >
                Post
              </button>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="feed">
          {posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id} className="post">
              <Link 
                to={`/user/${post.author.handle}`} 
                className="avatar-link" 
                onClick={(e) => e.stopPropagation()} 
                style={{ textDecoration: 'none' }}
              >
                <div className="user-avatar" style={{ background: post.author.color }}>
                  {post.author.avatar}
                </div>
              </Link>
              
              <div className="post-main">
                <div className="post-header">
                  <div className="post-user-meta">
                    <Link 
                      to={`/user/${post.author.handle}`} 
                      onClick={(e) => e.stopPropagation()} 
                      className="post-profile-link"
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', color: 'inherit' }}
                    >
                      <span className="post-display-name">{post.author.name}</span>
                      {post.author.verified && (
                        <CheckCircle size={15} fill="#1d9bf0" color="white" style={{ margin: '0 2px' }} />
                      )}
                      <span className="post-handle-meta">@{post.author.handle}</span>
                    </Link>
                    <span className="post-handle-meta"> · {post.time}</span>
                    
                    {currentUser && post.author.handle !== currentUser.handle && (
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          handleFollowInPost(post.author.handle)
                        }}
                        className={`post-follow-btn ${followedHandles.includes(post.author.handle) ? 'following' : ''}`}
                        style={{
                          background: followedHandles.includes(post.author.handle) ? 'transparent' : 'white',
                          color: followedHandles.includes(post.author.handle) ? '#71767b' : 'black',
                          border: followedHandles.includes(post.author.handle) ? '1px solid #53575b' : 'none',
                          borderRadius: '9999px',
                          padding: '2px 10px',
                          fontSize: '0.8rem',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          marginLeft: '8px'
                        }}
                      >
                        {followedHandles.includes(post.author.handle) ? 'Following' : 'Follow'}
                      </button>
                    )}
                  </div>
                  {(currentUser?.role === 'admin' || post.author.handle === currentUser?.handle) && (
                    <button 
                      onClick={(e) => handleDeletePost(e, post.id)} 
                      className="post-delete-btn"
                      title="Delete Post"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <div className="post-content">
                  {post.description}
                </div>

                {post.videoUrl && (
                  <div className="post-media-container" onClick={(e) => e.preventDefault()}>
                    <video 
                      src={post.videoUrl} 
                      controls 
                      preload="metadata"
                    />
                  </div>
                )}

                {post.restricted ? (
                  <div className="post-media-container" onClick={(e) => e.preventDefault()} style={{ background: '#ef4444', padding: '20px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '180px' }}>
                    <div style={{ textAlign: 'center', color: 'white' }}>
                      <ShieldAlert size={36} style={{ marginBottom: '8px' }} />
                      <p style={{ fontSize: '14px', fontWeight: 'bold', margin: 0 }}>Due to local regulations, this content is restricted on vibestream</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {post.videoUrl && (
                      <div className="post-media-container" onClick={(e) => e.preventDefault()}>
                        <video
                          src={post.videoUrl}
                          controls
                          className="post-video-player"
                          style={{ width: '100%', maxHeight: '380px' }}
                        />
                      </div>
                    )}

                    {post.imageUrl && (
                      <div className="post-media-container" onClick={(e) => e.preventDefault()}>
                        <img
                          src={post.imageUrl}
                          alt="Post content"
                          style={{ width: '100%', display: 'block', maxHeight: '380px', objectFit: 'contain' }}
                        />
                      </div>
                    )}
                  </>
                )}

                <div className="post-footer-actions">
                  <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); showToast('Comment draft created!'); }} className="post-action action-reply">
                    <MessageCircle size={17} />
                    <span>{post.replies}</span>
                  </button>
                  <button 
                    onClick={(e) => handleRepost(e, post.id)} 
                    className={`post-action action-repost ${post.reposted ? 'reposted' : ''}`}
                    style={{ color: post.reposted ? '#00ba7c' : 'inherit' }}
                  >
                    <Repeat2 size={17} />
                    <span>{post.reposts}</span>
                  </button>
                  <button 
                    onClick={(e) => handleLike(e, post.id)} 
                    className={`post-action action-like ${post.liked ? 'liked' : ''}`}
                  >
                    <Heart size={17} />
                    <span>{post.likes}</span>
                  </button>
                  <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} className="post-action action-views">
                    <Share size={17} />
                    <span>{post.views}</span>
                  </button>
                  
                  {/* Share option */}
                  <button onClick={(e) => handleCopyLink(e, post.id)} className="post-action action-share" title="Copy Link">
                    <Share size={17} style={{ transform: 'rotate(-90deg)' }} />
                  </button>

                  {/* Direct forward to Bharatshield */}
                  <button 
                    onClick={(e) => handleForward(e, post)} 
                    className="post-action action-shield"
                    title="Forward to BharatShield"
                  >
                    <ShieldAlert size={14} />
                    <span>Forward</span>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="sidebar-right">
        <div className="search-bar">
          <Search size={18} color="#71767b" />
          <input type="text" placeholder="Search VibeStream" />
        </div>

        <div className="sidebar-panel">
          <div className="sidebar-panel-title">What's happening</div>
          <div className="trend-item">
            <span className="trend-category">Trending in Technology</span>
            <span className="trend-topic">#BharatShield</span>
            <span className="trend-posts">124K posts</span>
          </div>
          <div className="trend-item">
            <span className="trend-category">JEE Advanced · Trending</span>
            <span className="trend-topic">AIR 2 vs AIR 1</span>
            <span className="trend-posts">85.4K posts</span>
          </div>
          <div className="trend-item">
            <span className="trend-category">Trending in India</span>
            <span className="trend-topic">Deepfake Detection</span>
            <span className="trend-posts">45.2K posts</span>
          </div>
        </div>

        <div className="sidebar-panel">
          <div className="sidebar-panel-title">Who to follow</div>
          <div className="follow-item">
            <div className="follow-user">
              <div className="user-avatar" style={{ background: '#ec4899' }}>A</div>
              <div className="user-info">
                <span className="user-name">Ayush Rawat</span>
                <span className="user-handle">@ayush_rawat</span>
              </div>
            </div>
            <button onClick={() => showToast('Following Ayush!')} className="follow-btn">Follow</button>
          </div>
          <div className="follow-item">
            <div className="follow-user">
              <div className="user-avatar" style={{ background: '#f59e0b' }}>D</div>
              <div className="user-info">
                <span className="user-name">Darwin Dracula</span>
                <span className="user-handle">@darwin_drac</span>
              </div>
            </div>
            <button onClick={() => showToast('Following Darwin!')} className="follow-btn">Follow</button>
          </div>
        </div>
      </div>
    </div>
  )
}
