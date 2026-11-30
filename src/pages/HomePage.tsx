import { lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Kind, Org, Topic, TimelineEvent } from '../data/timeline'
import { filterTimeline, timeline } from '../data/timeline'
import { CurvedTimeline } from '../components/timeline/CurvedTimeline'
import { DashboardPanels } from '../components/timeline/DashboardPanels'
import { EventList } from '../components/timeline/EventList'
import { FilterChips } from '../components/timeline/FilterChips'
import { LiveTicker } from '../components/timeline/LiveTicker'
import { HoverCard } from '../components/timeline/HoverCard'
import '../styles/home.css'

const ForceOrbit = lazy(() =>
  import('../components/timeline/ForceOrbit').then((m) => ({ default: m.ForceOrbit })),
)

type ViewMode = 'graph' | 'curve'

export function HomePage() {
  const [org, setOrg] = useState<Org | '全部'>('全部')
  const [topic, setTopic] = useState<Topic | '全部'>('全部')
  const [kind, setKind] = useState<Kind | '全部'>('全部')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<ViewMode>('graph')
  const [hover, setHover] = useState<TimelineEvent | null>(null)
  const [hoverPosition, setHoverPosition] = useState<{ x: number; y: number } | null>(null)

  const events = useMemo(
    () => filterTimeline(timeline, { org, topic, kind, q: query }),
    [org, topic, kind, query],
  )

  const infraCount = events.filter((e) => e.topics.includes('AI Infra')).length
  const agentCount = events.filter((e) => e.topics.includes('AI Agent')).length

  const filterProps = {
    org,
    topic,
    kind,
    query,
    onOrg: setOrg,
    onTopic: setTopic,
    onKind: setKind,
    onQuery: setQuery,
    onReset: () => {
      setOrg('全部')
      setTopic('全部')
      setKind('全部')
      setQuery('')
    },
  }

  return (
    <div className="home">
      <section className="home-hero">
        <div>
          <div className="eyebrow">
            <span className="live-dot" />
            FORCE ORBIT · RESEARCH GRAPH / 2017 → 2026
          </div>
          <h1>
            让研究脉络
            <span>活起来</span>
          </h1>
          <p>
            力导向网络自动展开机构、主题与论文关系。拖拽节点、悬停读摘要、点击进入详情。筛选会实时重塑整张图。
          </p>
        </div>
        <div className="view-switch" role="tablist" aria-label="视图切换">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'graph'}
            className={view === 'graph' ? 'active' : ''}
            onClick={() => setView('graph')}
          >
            力导向网络
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'curve'}
            className={view === 'curve' ? 'active' : ''}
            onClick={() => setView('curve')}
          >
            弯曲时间线
          </button>
        </div>
      </section>

      <LiveTicker events={events} />

      <div className={`home-body ${view === 'graph' ? 'is-graph' : 'is-curve'}`}>
        {view === 'graph' ? (
          <>
            <div className="graph-stage panel">
              <Suspense fallback={<div className="empty-hint">加载力导向图谱…</div>}>
                <ForceOrbit
                  events={events}
                  onHoverEvent={(event, position) => {
                    setHover(event)
                    setHoverPosition(position ?? null)
                  }}
                />
                {hover && hoverPosition && (
                  <HoverCard event={hover} x={hoverPosition.x} y={hoverPosition.y} />
                )}
              </Suspense>
            </div>
            <DashboardPanels
              {...filterProps}
              events={events}
              allCount={timeline.length}
              infraCount={infraCount}
              agentCount={agentCount}
              hover={hover}
            />
          </>
        ) : (
          <>
            <div className="curve-filters panel">
              <FilterChips {...filterProps} />
            </div>
            <CurvedTimeline events={events} />
          </>
        )}
      </div>

      <EventList events={events} />

      <Link to="/topics/pretraining" className="pt-topic-link"><span>ORBIT FIELD GUIDE / 001</span><strong>预训练，从第一步到下一代模型。</strong><span>探索专题 ↗</span></Link>
      <Link to="/topics/inference" className="pt-topic-link"><span>ORBIT FIELD GUIDE / 002</span><strong>推理 Infra：从第一颗 Token 到系统设计。</strong><span>课程 · 交互实验 · 工程手册</span></Link>
      <Link to="/topics/architecture" className="pt-topic-link"><span>MODEL ARCHITECTURE / 2017–2026</span><strong>模型架构图谱：跟随一颗 Token，拆开整个模型。</strong><span>架构动画 · 计算实验 · 技术演进</span></Link>
    </div>
  )
}
