import '../App.css'
import { useDarkMode } from '../hooks/useDarkMode'
import { useFavorites } from '../context/FavoriteContext'

function NavBar() {
  const { isDark, toggleDark } = useDarkMode()
  const { favoriteCount } = useFavorites()
  return (
    <header className="navbar">
      <h1 className="logo">RUNOOB Blog</h1>
      {/* <a href="/" className="logo">RUNOOB Blog</a> */}
      <nav>
        <a href="/">首页</a>
        {favoriteCount > 0 && (
          <span className="fav-badge">收藏 {favoriteCount}</span>
        )}
        <button className="theme-btn" onClick={toggleDark}>
          {isDark ? '&#x2600; 亮色' : '☾ 暗黑'}
        </button>
      </nav>
    </header>
  )
}

export default NavBar