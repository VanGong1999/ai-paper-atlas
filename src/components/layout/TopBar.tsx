import { Link, NavLink, useLocation } from 'react-router-dom'

export function TopBar() {
  const { pathname } = useLocation()
  const onPaper = pathname.startsWith('/papers/')
  const onTopic = pathname.startsWith('/topics/')
  const onInference = pathname.startsWith('/topics/inference')
  const onLibraryDetail = pathname.startsWith('/library/') && pathname !== '/library'

  return (
    <header className={`topbar ${onInference?'inference-topbar':''}`}>
      <NavLink to="/" className="brand" end>
        <span className="brandmark">✳</span>
        <span>
          ORBIT
          <small>RESEARCH ATLAS</small>
        </span>
      </NavLink>
      <nav className="topnav">
        <NavLink to="/" end>
          研究时间线
        </NavLink>
        <NavLink to="/library">已收录论文</NavLink>
        <NavLink to="/reading">200 篇精读</NavLink>
        <NavLink to="/topics/pretraining">预训练专题</NavLink>
        <NavLink to="/topics/inference">推理 Infra 学院</NavLink>
        <NavLink to="/topics/architecture">模型架构图谱</NavLink>
        {onPaper && <span style={{ color: 'var(--text)' }}>论文可视化</span>}
        {onLibraryDetail && <span style={{ color: 'var(--text)' }}>论文详情</span>}
      </nav>
      {onPaper || onLibraryDetail ? (
        <Link className="toplink" to={onPaper ? '/' : '/library'}>
          ← {onPaper ? '返回时间线' : '返回列表'}
        </Link>
      ) : (
        <span className="toplink">{onInference ? '从零学习 · 交互实验 · 工程手册' : onTopic ? '从零学习 · 比较配方 · 回查来源' : '拖拽节点 · 悬停读摘要 · 点击进入'}</span>
      )}
    </header>
  )
}
