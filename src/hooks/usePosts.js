// 文件路径：src/hooks/usePosts.js
import { useState, useEffect, useMemo } from 'react'

export function usePosts() {
  const [articles, setArticles] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('全部')
  const [keyword, setKeyword] = useState('')

  // 加载数据
  useEffect(() => {
    let cancelled = false
    async function fetchPosts() {
      setIsLoading(true)
      setError(null)
      try {
        const res = await fetch('/posts.json')
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        if (!cancelled) setArticles(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }
    fetchPosts()
    return () => { cancelled = true }
  }, [])

  // 提取所有分类
  const categories = useMemo(() => {
    return ['全部', ...new Set(articles.map(a => a.category))]
  }, [articles])
  function useDebounce(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
      // 设置定时器：delay ms 后更新 debouncedValue
      const timer = setTimeout(() => {
        setDebouncedValue(value)
      }, delay)

      // 清理函数：如果 value 在 delay 内又变了，清除上一个定时器
      return () => clearTimeout(timer)
    }, [value, delay])

    return debouncedValue
  }
  const debouncedKeyword = useDebounce(keyword.trim().toLowerCase(), 500)

  // 根据分类过滤文章
  const filteredArticles = useMemo(() => {
    let result = articles
    // 先按分类过滤
    if (activeCategory !== '全部') {
      result = result.filter(a => a.category === activeCategory)
    }
    // 再按关键词过滤
    if (debouncedKeyword) {
      result = result.filter(a => 
        a.title.toLowerCase().includes(debouncedKeyword) || a.summary.toLowerCase().includes(debouncedKeyword)
      )
    }
    return result
  }, [articles, activeCategory, debouncedKeyword])

  // 根据 ID 查找文章
  function getArticleById(id) {
    return articles.find(a => a.id === Number(id))
  }

  // 重新加载
  function refetch() {
    // 触发 useEffect 的另一种方式：用 key 或增强 state
    window.location.reload()
  }

  return {
    articles, isLoading, error,
    activeCategory, setActiveCategory,
    keyword, setKeyword,
    categories,
    filteredArticles,
    getArticleById,
    refetch
  }
}