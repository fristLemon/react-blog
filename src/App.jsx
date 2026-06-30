
import './App.css'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'

function App() {
  return (
    <div className="app">
      {/* 顶部导航栏 */}
      <NavBar />

      {/* 主内容区 */}
      <main className="container">
        {/* Outlet 是嵌套路由的出口：子路由匹配到的组件会在这里渲染 */}
        <Outlet />
      </main>

      {/* 页脚 */}
      <footer className="footer">
        <p>© 2024 RUNOOB Blog. Powered by React.</p>
      </footer>
    </div>
  )
}

export default App
