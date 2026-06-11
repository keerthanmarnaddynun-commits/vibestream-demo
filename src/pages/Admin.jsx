import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Sparkles, Home as HomeIcon, Compass, Bell, Mail, Bookmark, 
  User, MoreHorizontal, ShieldAlert, AlertTriangle, Trash2, 
  CheckCircle, ArrowLeft, ExternalLink, RefreshCw, LogOut, Search
} from 'lucide-react'

export default function Admin() {
  const [user, setUser] = useState(null)
  const [notices, setNotices] = useState([])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [toastMessage, setToastMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const currentUser = localStorage.getItem('vibe_current_user')
    if (!currentUser) {
      navigate('/login')
      return
    }
    const parsedUser = JSON.parse(currentUser)
    if (parsedUser.role !== 'admin') {
      navigate('/')
      return
    }
    setUser(parsedUser)

    // Load posts
    const savedPosts = localStorage.getItem('vibe_posts_v3')
    setPosts(savedPosts ? JSON.parse(savedPosts) : [])

    fetchNotices()
  }, [navigate])

  const fetchNotices = async () => {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:4001/api/takedown-notices')
      if (res.ok) {
        const data = await res.json()
        setNotices(data)
      }
    } catch (e) {
      console.error('Error fetching takedown notices', e)
    } finally {
      setLoading(false)
    }
  }

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(''), 2500)
  }

  const handleLogout = () => {
    localStorage.removeItem('vibe_current_user')
    navigate('/login')
  }

  const findMatchingPost = (sourceUrl) => {
    return posts.find(p => {
      // Match by exact static file path
      if (p.imageUrl && sourceUrl.includes(p.imageUrl)) return true
      if (p.videoUrl && sourceUrl.includes(p.videoUrl)) return true
      
      // Extract filename from sourceUrl and match against post imageUrl/videoUrl
      try {
        const urlObj = new URL(sourceUrl)
        const pathname = urlObj.pathname
        const filename = pathname.split('/').pop()
        
        if (filename) {
          if (p.imageUrl && p.imageUrl.includes(filename)) return true
          if (p.videoUrl && p.videoUrl.includes(filename)) return true
        }
        
        // Check postId parameter for video endpoints
        const postIdParam = urlObj.searchParams.get('postId')
        if (postIdParam && Number(postIdParam) === p.id) return true
      } catch (e) {
        // ignore invalid URL checks
      }
      return false
    })
  }

  const handleTakedown = async (noticeId, post) => {
    if (window.confirm(`Are you sure you want to restrict this post by @${post.author.handle}?`)) {
      // 1. Mark post as restricted instead of deleting
      const updatedPosts = posts.map(p => {
        if (p.id === post.id) {
          return {
            ...p,
            restricted: true,
            restrictedAt: new Date().toISOString(),
            takedownNoticeId: noticeId
          }
        }
        return p
      })
      setPosts(updatedPosts)
      localStorage.setItem('vibe_posts_v3', JSON.stringify(updatedPosts))

      // 2. Call restrict-post endpoint
      try {
        await fetch('http://localhost:4001/api/restrict-post', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            postId: post.id, 
            noticeId: noticeId,
            mediaHash: post.mediaHash || null
          })
        })
      } catch (e) {
        console.error('Failed to call restrict-post endpoint', e)
      }

      // 3. Resolve notice in Express backend
      try {
        await fetch('http://localhost:4001/api/resolve-takedown', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: noticeId })
        })
      } catch (e) {
        console.error('Failed to resolve takedown in backend', e)
      }

      // 4. Update notices
      setNotices(prev => prev.filter(n => n.id !== noticeId))
      showToast('Post successfully restricted!')
    }
  }

  const handleRestore = async (post) => {
    if (window.confirm(`Are you sure you want to restore this post by @${post.author.handle}?`)) {
      // 1. Remove restricted status from post
      const updatedPosts = posts.map(p => {
        if (p.id === post.id) {
          const { restricted, restrictedAt, takedownNoticeId, ...rest } = p
          return rest
        }
        return p
      })
      setPosts(updatedPosts)
      localStorage.setItem('vibe_posts_v3', JSON.stringify(updatedPosts))

      // 2. Call restore-post endpoint
      try {
        await fetch('http://localhost:4001/api/restore-post', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postId: post.id })
        })
      } catch (e) {
        console.error('Failed to call restore-post endpoint', e)
      }

      showToast('Post successfully restored!')
    }
  }

  const handleDismissNotice = async (noticeId) => {
    try {
      await fetch('http://localhost:4001/api/resolve-takedown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: noticeId })
      })
      setNotices(prev => prev.filter(n => n.id !== noticeId))
      showToast('Notice dismissed successfully.')
    } catch (e) {
      console.error('Failed to dismiss notice', e)
    }
  }

  const handleEnforceTakedown = async (notice) => {
    try {
      // Find the matching post using the improved lookup
      const matchedPost = findMatchingPost(notice.sourceUrl)
      
      if (matchedPost) {
        // Mark the post as restricted in local database
        const updatedPosts = posts.map(p => {
          if (p.id === matchedPost.id) {
            return {
              ...p,
              restricted: true,
              restrictedAt: new Date().toISOString(),
              takedownNoticeId: notice.id
            }
          }
          return p
        })
        setPosts(updatedPosts)
        localStorage.setItem('vibe_posts_v3', JSON.stringify(updatedPosts))
        
        // Call VibeStream backend to mark as enforced
        await fetch('http://localhost:4001/api/restrict-post', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            postId: matchedPost.id,
            mediaHash: notice.mediaHash,
            noticeId: notice.id
          })
        })
      } else {
        // If no post found, still call the takedown endpoint to log the enforcement
        await fetch('http://localhost:4001/api/takedown', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sourceUrl: notice.sourceUrl,
            caseId: notice.caseId,
            reason: notice.reason,
            mediaHash: notice.mediaHash,
            legalPacketId: notice.legalPacketId,
            prediction: notice.prediction,
            confidence: notice.confidence,
            reportId: notice.reportId,
            status: 'notice_delivered'
          })
        })
      }
      
      // Update notice status locally
      setNotices(prev => prev.map(n => 
        n.id === notice.id ? { ...n, status: 'notice_delivered' } : n
      ))
      
      showToast('Statutory takedown enforced successfully!')
    } catch (e) {
      console.error('Failed to enforce takedown', e)
      showToast('Failed to enforce takedown')
    }
  }

  const handleCrossVerification = async (notice) => {
    try {
      showToast('Redirecting to BharatShield for independent analysis...')
      
      // Extract the static URL from the notice sourceUrl
      let staticUrl = notice.sourceUrl
      try {
        const urlObj = new URL(notice.sourceUrl)
        // If the sourceUrl is the VibeStream API endpoint, we need to find the actual static URL
        if (urlObj.pathname.includes('/api/get-content')) {
          // Try to find the matching post to get the actual static URL
          const matchedPost = findMatchingPost(notice.sourceUrl)
          if (matchedPost) {
            staticUrl = matchedPost.imageUrl || matchedPost.videoUrl
            // Convert relative paths to absolute URLs
            if (staticUrl && !staticUrl.startsWith('http')) {
              staticUrl = `http://localhost:4000${staticUrl}`
            }
          }
        }
      } catch (e) {
        console.error('Error parsing sourceUrl, using original', e)
      }
      
      // Redirect to BharatShield frontend analyze page with the sourceUrl
      // This opens BharatShield in a new tab with the content pre-loaded for analysis
      const bharatShieldUrl = `http://localhost:3000/analyze?sourceUrl=${encodeURIComponent(staticUrl)}`
      window.open(bharatShieldUrl, '_blank')
      
      showToast('Opened BharatShield analysis page in new tab')
    } catch (e) {
      console.error('Failed to perform cross-verification', e)
      showToast('Failed to open BharatShield analysis')
    }
  }

  if (!user) return null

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
            <Link to="/admin" className="sidebar-item active" style={{ color: '#ef4444' }}>
              <ShieldAlert size={24} />
              <span>Admin Panel</span>
            </Link>
            <a href="http://localhost:3000" className="sidebar-item" style={{ color: '#3b82f6' }}>
              <ExternalLink size={24} />
              <span>BharatShield</span>
            </a>
          </div>
        </div>

        <div className="sidebar-user" style={{ borderTop: '1px solid #2f3336', paddingTop: '16px' }}>
          <div className="sidebar-user-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div className="user-avatar" style={{ background: user.color }}>{user.avatar}</div>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-handle">@{user.handle}</span>
              </div>
            </div>
            <button onClick={handleLogout} className="logout-btn" title="Sign Out" style={{ background: 'none', border: 'none', color: '#71767b', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Feed */}
      <div className="feed-center">
        <div className="feed-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link to="/" className="back-btn" title="Back to Feed">
              <ArrowLeft size={20} />
            </Link>
            <h2>Admin Control Panel</h2>
          </div>
          <button onClick={fetchNotices} className="refresh-btn" title="Refresh Notices">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
        </div>

        <div className="admin-content-section" style={{ padding: '16px' }}>
          <div className="admin-welcome-card" style={{ background: '#16181c', padding: '16px', borderRadius: '16px', border: '1px solid #2f3336', marginBottom: '24px' }}>
            <h3 style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 'bold' }}>
              <ShieldAlert size={20} /> Legal Takedown Compliance (IT Rules)
            </h3>
            <p style={{ color: '#71767b', fontSize: '14px', marginTop: '8px', lineHeight: '1.5' }}>
              As a compliance officer/admin, you are required under regulatory frameworks to review reported deepfakes forwarded by BharatShield. Verify the evidence package and use the one-click takedown utility below to purge illegal synthetic content from the VibeStream database.
            </p>
          </div>

          <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: '24px 0 16px 0', borderBottom: '1px solid #2f3336', paddingBottom: '8px' }}>
            Active Notices ({notices.length})
          </h3>

          {loading && notices.length === 0 ? (
            <div className="admin-status-message" style={{ textAlign: 'center', padding: '40px 0', color: '#71767b' }}>
              <RefreshCw size={24} className="spin" style={{ margin: '0 auto 12px auto' }} />
              Loading notices from BharatShield...
            </div>
          ) : notices.length === 0 ? (
            <div className="admin-status-message" style={{ textAlign: 'center', padding: '40px 0', color: '#71767b', background: '#16181c', borderRadius: '16px', border: '1px solid #2f3336' }}>
              <CheckCircle size={32} color="#00ba7c" style={{ margin: '0 auto 12px auto' }} />
              <p style={{ fontWeight: '500', color: '#e7e9ea' }}>All Clear!</p>
              <p style={{ fontSize: '13px', marginTop: '4px' }}>No pending takedown notices from BharatShield.</p>
            </div>
          ) : (
            <div className="notices-list" style={{ display: 'flex', flexDirection: 'col', gap: '16px' }}>
              {notices.map(notice => {
                const matchedPost = findMatchingPost(notice.sourceUrl)
                return (
                  <div key={notice.id} className="notice-card" style={{ background: '#16181c', borderRadius: '16px', border: '1px solid #2f3336', overflow: 'hidden' }}>
                    {/* Notice Info Bar */}
                    <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '12px 16px', borderBottom: '1px solid #2f3336', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle size={16} color="#ef4444" />
                        <span style={{ fontWeight: 'bold', color: '#ef4444', fontSize: '13px' }}>Notice {notice.caseId}</span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#71767b' }}>
                        {new Date(notice.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <div style={{ padding: '16px' }}>
                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ fontSize: '12px', color: '#71767b', textTransform: 'uppercase', fontWeight: 'bold' }}>Reason for Takedown Request</div>
                        <div style={{ fontSize: '15px', color: '#e7e9ea', marginTop: '4px', fontWeight: '500' }}>{notice.reason}</div>
                        <div style={{ fontSize: '12px', color: '#71767b', marginTop: '8px', wordBreak: 'break-all' }}>
                          Source URL: <a href={notice.sourceUrl} target="_blank" rel="noreferrer" style={{ color: '#1d9bf0', textDecoration: 'underline' }}>{notice.sourceUrl}</a>
                        </div>
                      </div>

                      {/* Matched Content Preview */}
                      <div style={{ background: '#0a0a0c', border: '1px solid #2f3336', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
                        <div style={{ fontSize: '11px', color: '#71767b', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: '8px' }}>Associated Website Post</div>
                        
                        {matchedPost ? (
                          <div style={{ display: 'flex', gap: '12px' }}>
                            <div className="user-avatar" style={{ background: matchedPost.author.color, shrink: 0 }}>{matchedPost.author.avatar}</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span style={{ fontWeight: 'bold', color: '#e7e9ea' }}>{matchedPost.author.name}</span>
                                <span style={{ color: '#71767b', fontSize: '13px' }}>@{matchedPost.author.handle}</span>
                                {matchedPost.restricted && (
                                  <span style={{ background: '#ef4444', color: 'white', fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', fontWeight: 'bold' }}>RESTRICTED</span>
                                )}
                              </div>
                              <p style={{ color: '#e7e9ea', fontSize: '14px', marginTop: '4px', whiteSpace: 'pre-wrap' }}>{matchedPost.description}</p>

                              {matchedPost.restricted ? (
                                <div style={{ background: '#ef4444', color: 'white', padding: '12px', borderRadius: '8px', marginTop: '8px', fontSize: '13px' }}>
                                  Due to local regulations, this content is restricted on vibestream
                                </div>
                              ) : (
                                <>
                                  {matchedPost.imageUrl && (
                                    <img
                                      src={matchedPost.imageUrl}
                                      alt="Violating file"
                                      style={{ height: '80px', borderRadius: '8px', objectFit: 'cover', marginTop: '8px', border: '1px solid #2f3336' }}
                                    />
                                  )}
                                  {matchedPost.videoUrl && (
                                    <div style={{ background: '#16181c', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', color: '#71767b', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', width: 'fit-content' }}>
                                      <Trash2 size={14} /> Video Attachment ({matchedPost.videoUrl})
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div style={{ color: '#71767b', fontSize: '13px', padding: '8px 0' }}>
                            Post not found in local database. 
                            {notice.status === 'pending' && (
                              <button
                                onClick={() => handleEnforceTakedown(notice)}
                                className="btn btn-danger"
                                style={{ 
                                  marginTop: '8px', 
                                  padding: '8px 16px', 
                                  borderRadius: '9999px', 
                                  fontSize: '13px', 
                                  background: '#ef4444', 
                                  color: 'white', 
                                  border: 'none', 
                                  cursor: 'pointer', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  gap: '6px', 
                                  fontWeight: 'bold' 
                                }}
                              >
                                ⚠️ Enforce Statutory Content Takedown (IT Rules)
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Action Row */}
                      <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleCrossVerification(notice)}
                          className="btn btn-secondary"
                          style={{ padding: '8px 16px', borderRadius: '9999px', fontSize: '14px', background: '#1d9bf0', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}
                        >
                          <Search size={16} /> Run Independent Cross-Verification
                        </button>
                        {matchedPost ? (
                          <>
                            {matchedPost.restricted ? (
                              <button
                                onClick={() => handleRestore(matchedPost)}
                                className="btn btn-secondary"
                                style={{ padding: '8px 16px', borderRadius: '9999px', fontSize: '14px', background: '#00ba7c', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}
                              >
                                <RefreshCw size={16} /> Restore Post
                              </button>
                            ) : (
                              <>
                                <button
                                  onClick={() => handleDismissNotice(notice.id)}
                                  className="btn btn-secondary"
                                  style={{ padding: '8px 16px', borderRadius: '9999px', fontSize: '14px', background: '#2f3336', color: 'white', border: 'none', cursor: 'pointer' }}
                                >
                                  Ignore / Dismiss Notice
                                </button>
                                <button
                                  onClick={() => handleTakedown(notice.id, matchedPost)}
                                  className="btn btn-danger"
                                  style={{ padding: '8px 16px', borderRadius: '9999px', fontSize: '14px', background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}
                                >
                                  <ShieldAlert size={16} /> Restrict Post
                                </button>
                              </>
                            )}
                          </>
                        ) : (
                          <button
                            onClick={() => handleDismissNotice(notice.id)}
                            className="btn btn-secondary"
                            style={{ padding: '8px 16px', borderRadius: '9999px', fontSize: '14px', background: '#2f3336', color: 'white', border: 'none', cursor: 'pointer' }}
                          >
                            Dismiss Resolved Notice
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="sidebar-right">
        <div className="sidebar-panel">
          <div className="sidebar-panel-title">System Health</div>
          <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ color: '#71767b' }}>Server Connection</span>
              <span style={{ color: '#00ba7c', fontWeight: 'bold' }}>ONLINE</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ color: '#71767b' }}>Express API Port</span>
              <span style={{ color: '#e7e9ea', fontFamily: 'mono' }}>4001</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ color: '#71767b' }}>BharatShield Webhook</span>
              <span style={{ color: '#00ba7c', fontWeight: 'bold' }}>ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
