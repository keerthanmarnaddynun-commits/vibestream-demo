import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, Calendar, Sparkles, Home as HomeIcon, Compass, Bell, Mail, Bookmark, 
  User as UserIcon, MoreHorizontal, ShieldAlert, CheckCircle, MessageCircle, 
  Repeat2, Heart, Share, Trash2, LogOut, Plus
} from 'lucide-react'

// Dummy BIOS for mock profiles
const mockBios = {
  harsh_jee2: {
    bio: 'Tech enthusiast. JEE Advanced AIR 2. Exploring coding, algorithms, and deep learning. Let’s change the world.',
    joined: 'Joined January 2024',
    following: 154,
    followers: 12000
  },
  achadosviraisof: {
    bio: 'Sharing incredible animations, viral discoveries, and creative engineering marvels. Daily dose of awe! ✨',
    joined: 'Joined March 2023',
    following: 89,
    followers: 85200
  },
  bolly_leaks: {
    bio: 'Uncovering the untold stories of Bollywood. Behind the scenes, scandals, leaks, and exclusive celebrity gossip! 🎬',
    joined: 'Joined June 2025',
    following: 12,
    followers: 450
  },
  cricket_rumors: {
    bio: 'Cricket news, pitch gossip, selection rumors, and match leaks. Your #1 source for cricket analysis and updates! 🏏',
    joined: 'Joined September 2025',
    following: 25,
    followers: 980
  },
  bolly_gossip_hub: {
    bio: 'Spitting hot tea and celebrity rumors directly from Mumbai. The hub for all Bollywood gossip. ☕💅',
    joined: 'Joined October 2025',
    following: 34,
    followers: 1820
  },
  film_truths: {
    bio: 'Separating facts from fiction in Indian Cinema. Leaked set pictures, reviews, and insider info! 🎥',
    joined: 'Joined July 2025',
    following: 19,
    followers: 750
  },
  tn_politics_uncut: {
    bio: 'Raw, unbiased updates on Tamil Nadu politics. Policy analysis, meeting leaks, and election updates. 📰',
    joined: 'Joined November 2025',
    following: 8,
    followers: 3120
  },
  media_watch_in: {
    bio: 'Watching the media closely. Leaks from TV studios, editor gossip, and breaking media network news.',
    joined: 'Joined May 2025',
    following: 15,
    followers: 1280
  },
  mh_insider: {
    bio: 'Secret political leaks and corporate-political nexus updates from Maharashtra. Keeping the government accountable.',
    joined: 'Joined August 2025',
    following: 44,
    followers: 1420
  },
  cine_insider: {
    bio: 'Leaked scripts, first look reviews, and international cinema gossip. A filmmaker’s underground diary. 🎭',
    joined: 'Joined December 2025',
    following: 5,
    followers: 410
  },
  bengal_khabar: {
    bio: 'Breaking news and high-tension updates directly from West Bengal politics and grassroots rallies. ✊',
    joined: 'Joined April 2025',
    following: 22,
    followers: 2840
  },
  sandal_spy: {
    bio: 'Spying on Sandalwood, Tollywood, and Kollywood. Audio launches, movie announcements, and actor rumors! 🎵',
    joined: 'Joined September 2025',
    following: 41,
    followers: 125
  }
}

export default function UserPage() {
  const { handle } = useParams()
  const navigate = useNavigate()
  const [currentUser, setCurrentUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [userProfile, setUserProfile] = useState(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState('posts') // 'posts' | 'followers' | 'following'
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    // Auth Check
    const userStr = localStorage.getItem('vibe_current_user')
    if (!userStr) {
      navigate('/login')
      return
    }
    const loggedIn = JSON.parse(userStr)
    setCurrentUser(loggedIn)

    // Load Posts
    const savedPosts = localStorage.getItem('vibe_posts_v3')
    const parsedPosts = savedPosts ? JSON.parse(savedPosts) : []
    setPosts(parsedPosts)

    // Check if this handle matches logged in user or existing posts
    let profileData = null

    if (handle === loggedIn.handle) {
      profileData = {
        name: loggedIn.name,
        handle: loggedIn.handle,
        avatar: loggedIn.avatar,
        color: loggedIn.color,
        verified: loggedIn.role === 'admin',
        bio: 'Welcome to your profile! Write updates, upload photos/videos, and keep checking deepfake alerts.',
        joined: 'Joined June 2026',
        following: 0,
        followersCount: 0
      }
    } else {
      // Look for user in posts to get name, avatar, color
      const matchingPost = parsedPosts.find(p => p.author.handle === handle)
      if (matchingPost) {
        const bioData = mockBios[handle] || {
          bio: 'Exploring VibeStream and catching up with daily news trends.',
          joined: 'Joined October 2025',
          following: 10,
          followers: 0
        }
        profileData = {
          name: matchingPost.author.name,
          handle: matchingPost.author.handle,
          avatar: matchingPost.author.avatar,
          color: matchingPost.author.color,
          verified: matchingPost.author.verified,
          bio: bioData.bio,
          joined: bioData.joined,
          following: bioData.following,
          followersCount: bioData.followers
        }
      } else {
        // Fallback profile if user does not exist in posts
        profileData = {
          name: handle,
          handle: handle,
          avatar: handle.charAt(0).toUpperCase(),
          color: 'linear-gradient(135deg, #71767b, #53575b)',
          verified: false,
          bio: 'No bio available.',
          joined: 'Joined recently',
          following: 0,
          followersCount: 0
        }
      }
    }

    setUserProfile(profileData)

    // Check follow status
    const followedStr = localStorage.getItem('vibe_followed_handles')
    const followed = followedStr ? JSON.parse(followedStr) : []
    setIsFollowing(followed.includes(handle))
  }, [handle, navigate])

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(''), 2500)
  }

  const handleFollowToggle = () => {
    if (!userProfile) return
    const followedStr = localStorage.getItem('vibe_followed_handles')
    let followed = followedStr ? JSON.parse(followedStr) : []

    let updatedFollowing = false
    if (followed.includes(handle)) {
      followed = followed.filter(h => h !== handle)
      showToast(`Unfollowed @${handle}`)
    } else {
      followed.push(handle)
      updatedFollowing = true
      showToast(`Following @${handle}`)
    }

    localStorage.setItem('vibe_followed_handles', JSON.stringify(followed))
    setIsFollowing(updatedFollowing)
    
    // Adjust followers count
    setUserProfile(prev => {
      if (!prev) return prev
      return {
        ...prev,
        followersCount: updatedFollowing ? prev.followersCount + 1 : Math.max(0, prev.followersCount - 1)
      }
    })
  }

  const handleLike = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    const updated = posts.map(post => {
      if (post.id === postId) {
        const liked = !post.liked
        return {
          ...post,
          liked,
          likes: liked ? post.likes + 1 : post.likes - 1
        }
      }
      return post
    })
    setPosts(updated)
    localStorage.setItem('vibe_posts_v3', JSON.stringify(updated))
  }

  const handleRepost = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    const updated = posts.map(post => {
      if (post.id === postId) {
        const reposted = !post.reposted
        return {
          ...post,
          reposted,
          reposts: reposted ? post.reposts + 1 : post.reposts - 1
        }
      }
      return post
    })
    setPosts(updated)
    localStorage.setItem('vibe_posts_v3', JSON.stringify(updated))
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
    window.location.href = `http://localhost:3000/?sourceUrl=${encodedUrl}`
  }

  const handleDeletePost = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    if (window.confirm("Are you sure you want to delete this post?")) {
      const updated = posts.filter(post => post.id !== postId)
      setPosts(updated)
      localStorage.setItem('vibe_posts_v3', JSON.stringify(updated))
      showToast('Post deleted successfully')
    }
  }

  const handleCopyLink = (e, postId) => {
    e.preventDefault()
    e.stopPropagation()
    const link = `${window.location.origin}/post/${postId}`
    navigator.clipboard.writeText(link)
    showToast('Link copied to clipboard!')
  }

  if (!currentUser || !userProfile) return null

  // Filter posts authored by this user
  const userTweets = posts.filter(p => p.author.handle === handle)

  // Followers list: if isFollowing is true, let the currentUser be listed!
  const followersList = []
  if (isFollowing) {
    followersList.push({
      name: currentUser.name,
      handle: currentUser.handle,
      avatar: currentUser.avatar,
      color: currentUser.color,
      bio: 'Current logged-in user session'
    })
  }

  return (
    <div className="app-container">
      {toastMessage && <div className="toast">{toastMessage}</div>}

      {/* Left Sidebar */}
      <div className="sidebar-left">
        <div>
          <Link to="/" className="sidebar-logo">
            <Sparkles size={28} color="#1d9bf0" />
            <span>VibeStream</span>
          </Link>
          
          <div className="sidebar-menu">
            <Link to="/" className="sidebar-item">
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
            {currentUser.role === 'admin' ? (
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
            <Link to={`/user/${currentUser.handle}`} className="sidebar-item active">
              <UserIcon size={24} />
              <span>Profile</span>
            </Link>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Settings loaded.'); }} className="sidebar-item">
              <MoreHorizontal size={24} />
              <span>More</span>
            </a>
          </div>
        </div>

        <div className="sidebar-user" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingRight: '12px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="user-avatar" style={{ background: currentUser.color }}>
              {currentUser.avatar}
            </div>
            <div className="user-info">
              <span className="user-name">{currentUser.name}</span>
              <span className="user-handle">@{currentUser.handle}</span>
            </div>
          </div>
          <button 
            onClick={() => {
              localStorage.removeItem('vibe_current_user')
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

      {/* Center Feed / Profile view */}
      <div className="feed-center">
        {/* Header with back button */}
        <div className="post-detail-header" style={{ justifyContent: 'flex-start', gap: '20px' }}>
          <Link to="/" className="back-btn" title="Back to Home">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{userProfile.name}</h2>
            <span style={{ fontSize: '0.8rem', color: '#71767b' }}>{userTweets.length} posts</span>
          </div>
        </div>

        {/* Banner section */}
        <div style={{ height: '200px', background: userProfile.color, position: 'relative' }} className="profile-banner">
          {/* Avatar overlay */}
          <div style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '50%', 
            background: userProfile.color, 
            border: '4px solid #000', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '3rem', 
            fontWeight: 'bold',
            color: 'white',
            position: 'absolute',
            bottom: '-60px',
            left: '16px',
            boxShadow: '0 0 10px rgba(0,0,0,0.5)'
          }}>
            {userProfile.avatar}
          </div>
        </div>

        {/* Profile Action Row */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px 16px', minHeight: '60px' }}>
          {handle !== currentUser.handle ? (
            <button 
              onClick={handleFollowToggle}
              className={`follow-btn-main ${isFollowing ? 'following' : ''}`}
              style={{
                background: isFollowing ? 'transparent' : 'white',
                color: isFollowing ? 'white' : 'black',
                border: isFollowing ? '1px solid #53575b' : 'none',
                borderRadius: '9999px',
                padding: '8px 24px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '0.95rem',
                transition: 'all 0.2s'
              }}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          ) : (
            <button 
              onClick={() => showToast('Edit Profile features coming soon!')}
              className="edit-profile-btn"
              style={{
                background: 'transparent',
                color: 'white',
                border: '1px solid #53575b',
                borderRadius: '9999px',
                padding: '8px 20px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Edit Profile
            </button>
          )}
        </div>

        {/* User Details */}
        <div style={{ padding: '0 16px 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <h1 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'white' }}>{userProfile.name}</h1>
            {userProfile.verified && (
              <CheckCircle size={18} fill="#1d9bf0" color="white" style={{ marginTop: '2px' }} />
            )}
          </div>
          <span style={{ color: '#71767b', fontSize: '0.95rem' }}>@{userProfile.handle}</span>

          <p style={{ color: '#e7e9ea', marginTop: '12px', fontSize: '0.95rem', lineHeight: '1.4' }}>
            {userProfile.bio}
          </p>

          <div style={{ display: 'flex', gap: '16px', color: '#71767b', fontSize: '0.9rem', marginTop: '12px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={16} />
              <span>{userProfile.joined}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', marginTop: '16px', fontSize: '0.9rem' }}>
            <div>
              <span style={{ color: 'white', fontWeight: 'bold' }}>{userProfile.following}</span>
              <span style={{ color: '#71767b', marginLeft: '4px' }}>Following</span>
            </div>
            <div>
              <span style={{ color: 'white', fontWeight: 'bold' }}>{userProfile.followersCount}</span>
              <span style={{ color: '#71767b', marginLeft: '4px' }}>Followers</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="feed-tabs" style={{ borderBottom: '1px solid #2f3336' }}>
          <div 
            onClick={() => setActiveTab('posts')} 
            className={`feed-tab ${activeTab === 'posts' ? 'active' : ''}`}
            style={{ flex: 1, textAlign: 'center' }}
          >
            Posts
          </div>
          <div 
            onClick={() => setActiveTab('followers')} 
            className={`feed-tab ${activeTab === 'followers' ? 'active' : ''}`}
            style={{ flex: 1, textAlign: 'center' }}
          >
            Followers ({userProfile.followersCount})
          </div>
          <div 
            onClick={() => setActiveTab('following')} 
            className={`feed-tab ${activeTab === 'following' ? 'active' : ''}`}
            style={{ flex: 1, textAlign: 'center' }}
          >
            Following ({userProfile.following})
          </div>
        </div>

        {/* Feed / Tab content */}
        {activeTab === 'posts' && (
          <div className="feed">
            {userTweets.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#71767b' }}>
                No posts yet by @{userProfile.handle}.
              </div>
            ) : (
              userTweets.map(post => (
                <Link to={`/post/${post.id}`} key={post.id} className="post">
                  <div className="user-avatar" style={{ background: post.author.color }}>
                    {post.author.avatar}
                  </div>
                  
                  <div className="post-main">
                    <div className="post-header">
                      <div className="post-user-meta">
                        <span className="post-display-name">{post.author.name}</span>
                        {post.author.verified && (
                          <CheckCircle size={15} fill="#1d9bf0" color="white" style={{ margin: '0 2px' }} />
                        )}
                        <span className="post-handle-meta">@{post.author.handle} · {post.time}</span>
                      </div>
                      {(currentUser.role === 'admin' || post.author.handle === currentUser.handle) && (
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

                    {post.imageUrl && (
                      <div className="post-media-container" onClick={(e) => e.preventDefault()}>
                        <img 
                          src={post.imageUrl} 
                          alt="Post content"
                          style={{ width: '100%', display: 'block', maxHeight: '380px', objectFit: 'contain' }}
                        />
                      </div>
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
                      
                      <button onClick={(e) => handleCopyLink(e, post.id)} className="post-action action-share" title="Copy Link">
                        <Share size={17} style={{ transform: 'rotate(-90deg)' }} />
                      </button>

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
              ))
            )}
          </div>
        )}

        {activeTab === 'followers' && (
          <div className="followers-tab-content">
            {followersList.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#71767b' }}>
                <UserIcon size={40} style={{ margin: '0 auto 12px auto', display: 'block', opacity: 0.5 }} />
                <p style={{ fontWeight: 'bold', color: '#e7e9ea', fontSize: '1.1rem' }}>No followers</p>
                <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                  {handle === currentUser.handle 
                    ? "You don't have any followers yet." 
                    : `No one is following @${handle} yet. Follow them to be the first!`}
                </p>
              </div>
            ) : (
              <div className="users-list">
                {followersList.map(follower => (
                  <div key={follower.handle} className="follow-item" style={{ borderBottom: '1px solid #2f3336' }}>
                    <div className="follow-user">
                      <div className="user-avatar" style={{ background: follower.color }}>{follower.avatar}</div>
                      <div className="user-info">
                        <span className="user-name" style={{ color: 'white' }}>{follower.name}</span>
                        <span className="user-handle" style={{ color: '#71767b' }}>@{follower.handle}</span>
                        <p style={{ fontSize: '0.8rem', color: '#e7e9ea', marginTop: '4px' }}>{follower.bio}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'following' && (
          <div className="following-tab-content">
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#71767b' }}>
              <UserIcon size={40} style={{ margin: '0 auto 12px auto', display: 'block', opacity: 0.5 }} />
              <p style={{ fontWeight: 'bold', color: '#e7e9ea', fontSize: '1.1rem' }}>Not following anyone</p>
              <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                {handle === currentUser.handle 
                  ? "You aren't following anyone yet." 
                  : `@${handle} isn't following anyone yet.`}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Right Sidebar */}
      <div className="sidebar-right">
        <div className="sidebar-panel">
          <div className="sidebar-panel-title">What's happening</div>
          <div className="trend-item">
            <span className="trend-category">Trending in Technology</span>
            <span className="trend-topic">#BharatShield</span>
            <span className="trend-posts">124K posts</span>
          </div>
        </div>
      </div>
    </div>
  )
}
