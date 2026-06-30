import {createBrowserRouter} from 'react-router-dom'
import App from '../App'
import HomePage from '../pages/HomePage'
import PostPage from '../pages/PostPage'

const router = createBrowserRouter([
  { 
    path: "/",
    element: <App />,
    children: [
      {
        index: true,          // index: true 表示 / 路径的默认子路由
        element: <HomePage />
      },
      {
        path: 'post/:id',     // 动态路由：:id 匹配任意值
        element: <PostPage />
      }
    ]
  },
]);
export default router