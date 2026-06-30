import { useParams, Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoriteContext'
import { usePosts } from '../hooks/usePosts'

function PostPage() {
  // useParams 返回一个对象，包含 URL 中的参数
  const { id } = useParams()
  const { isLoading, error, getArticleById } = usePosts()
  const { isFavorite, toggleFavorite } = useFavorites()

  const article = getArticleById(id)
  if (isLoading) return <p className="status-msg">加载中...</p>
  if (error) return <p className="status-msg error">加载失败：{error}</p>
  // 文章不存在
  if (!article) {
    return (
      <div className="not-found">
        <h2>文章不存在</h2>
        <p>找不到 ID 为 {id} 的文章</p>
        <Link to="/">返回首页</Link>
      </div>
    )
  }

  // 文章存在
  return (
    <article className="post-view">
      <span className="category-tag">{article.category}</span>
      <h1>{article.title}</h1>
      <time>{article.date}</time>
      <button className="fav-btn" onClick={() => toggleFavorite(article.id)}>
          {isFavorite(article.id) ? '&#x2665; 已收藏' : '♡ 收藏'}
        </button>
      {/* dangerouslySetInnerHTML 等价于 Vue 的 v-html，注意 XSS 风险 */}
      <div
        className="content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
      <Link to="/" className="back-link">← 返回首页</Link>
    </article>
  )
}
export default PostPage