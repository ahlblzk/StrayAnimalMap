import { useEffect, useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const initialAnimals = [
  {
    id: "cat-orange",
    name: "小橘",
    type: "猫",
    trait: "左耳缺角",
    status: "待确认",
    urgency: "normal",
    location: "青年路便利店后巷",
    distance: "0.4km",
    lastSeen: "14 分钟前",
    image: "https://picsum.photos/seed/map-cat/480/360",
    note: "可接近，毛发干净，疑似有固定投喂。",
    health: "稳定观察",
    sightings: 6,
    followers: 2,
    tasks: 1,
    coords: { top: "42%", left: "36%" },
    updates: ["今天 17:20 志愿者补充猫粮与清水。", "昨天 21:05 发现轻微打喷嚏，建议观察。"],
  },
  {
    id: "dog-white",
    name: "小白",
    type: "狗",
    trait: "后腿跛行",
    status: "紧急",
    urgency: "urgent",
    location: "城西桥下辅路",
    distance: "1.2km",
    lastSeen: "31 分钟前",
    image: "https://picsum.photos/seed/map-dog/480/360",
    note: "需要笼具与车辆协助，建议两人同行。",
    health: "疑似外伤",
    sightings: 3,
    followers: 5,
    tasks: 2,
    coords: { top: "26%", left: "66%" },
    updates: ["今天 16:42 有志愿者到场确认。", "今天 16:20 社区管理员提升紧急等级。"],
  },
  {
    id: "cat-black",
    name: "墨点",
    type: "猫",
    trait: "奶牛色",
    status: "稳定",
    urgency: "stable",
    location: "桂花公园东门",
    distance: "0.9km",
    lastSeen: "1 小时前",
    image: "https://picsum.photos/seed/black-white-cat-garden/480/360",
    note: "固定投喂点附近活动，亲人，已绝育剪耳。",
    health: "已绝育",
    sightings: 12,
    followers: 7,
    tasks: 0,
    coords: { top: "58%", left: "58%" },
    updates: ["今天 13:10 投喂点防雨盒状态良好。", "本周已完成绝育信息补录。"],
  },
];

const initialTasks = [
  {
    id: "task-dog-transfer",
    animalId: "dog-white",
    title: "白狗跛行，需要转运",
    priority: "紧急",
    detail: "桥下辅路，建议两人同行，预计 40 分钟。",
    status: "open",
  },
  {
    id: "task-water",
    animalId: "cat-orange",
    title: "补充投喂点清水",
    priority: "今天",
    detail: "青年路花坛，水盆已空。",
    status: "open",
  },
  {
    id: "task-deworm",
    animalId: "cat-orange",
    title: "小橘体外驱虫记录",
    priority: "完成",
    detail: "已上传照片回执，等待管理员确认。",
    status: "done",
  },
];

const initialPosts = [
  {
    id: "post-feeding-box",
    title: "青年路投喂点已更换防雨盒",
    body: "下雨天食物不再泡水，附近 3 只猫状态稳定。",
    image: "https://picsum.photos/seed/community-feeding/640/320",
    kind: "投喂点",
  },
  {
    id: "post-adoption",
    title: "领养回访：奶牛猫“芝麻”适应良好",
    body: "第 14 天回访，已完成免疫预约。",
    image: "",
    kind: "领养",
  },
];

const tabs = [
  { id: "map", title: "地图", menu: "地图首页", desc: "发现附近动物与投喂点" },
  { id: "detail", title: "档案", menu: "动物档案", desc: "健康、轨迹、救助状态" },
  { id: "report", title: "发布", menu: "发布发现", desc: "结构化提交新线索" },
  { id: "tasks", title: "任务", menu: "救助任务", desc: "接力、回执、优先级" },
  { id: "feed", title: "社区", menu: "社区协作", desc: "动态、领养、知识沉淀" },
  { id: "profile", title: "我的", menu: "个人影响", desc: "贡献记录与可信身份" },
];

const statusClass = {
  待确认: "warm",
  今天: "warm",
  紧急: "red",
  稳定: "jade",
  完成: "jade",
};

const blankReport = {
  type: "猫",
  trait: "黄白花",
  location: "青年路便利店后巷",
  note: "可接近，毛发干净，疑似有固定投喂。",
  urgency: "待确认",
};

function App() {
  const [activeScreen, setActiveScreen] = useState("map");
  const [filter, setFilter] = useState("全部");
  const [animals, setAnimals] = useState(initialAnimals);
  const [selectedAnimalId, setSelectedAnimalId] = useState(initialAnimals[0].id);
  const [tasks, setTasks] = useState(initialTasks);
  const [posts, setPosts] = useState(initialPosts);
  const [report, setReport] = useState(blankReport);
  const [toast, setToast] = useState("");

  const selectedAnimal = useMemo(
    () => animals.find((animal) => animal.id === selectedAnimalId) ?? animals[0],
    [animals, selectedAnimalId]
  );

  const filteredAnimals = useMemo(() => {
    if (filter === "紧急") return animals.filter((animal) => animal.urgency === "urgent");
    if (filter === "投喂点") return animals.filter((animal) => animal.tasks === 0 || animal.urgency === "stable");
    return animals;
  }, [animals, filter]);

  const impact = useMemo(
    () => ({
      sightings: animals.reduce((sum, animal) => sum + animal.sightings, 0),
      openTasks: tasks.filter((task) => task.status === "open").length,
      doneTasks: tasks.filter((task) => task.status === "done").length,
      posts: posts.length,
    }),
    [animals, posts.length, tasks]
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".nav", { y: -28, opacity: 0, duration: 0.8, ease: "power3.out" });
      gsap.from(".reveal-copy > *", {
        y: 44,
        opacity: 0,
        duration: 0.92,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".hero-device", {
        scale: 0.86,
        opacity: 0,
        duration: 1.05,
        delay: 0.12,
        ease: "power3.out",
      });
      gsap.utils.toArray(".motion-card").forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.88, opacity: 0.24 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "bottom 25%",
              scrub: true,
            },
          }
        );
      });
      gsap.utils.toArray(".scrub-word").forEach((word, index) => {
        gsap.fromTo(
          word,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".scrub-words",
              start: `top+=${index * 3} 72%`,
              end: "bottom 35%",
              scrub: true,
            },
          }
        );
      });
      gsap.utils.toArray(".stack-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 90, rotate: index % 2 ? 1.6 : -1.6, opacity: 0.35 },
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 38%",
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".app-screen.active > *",
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.52, stagger: 0.055, ease: "power3.out" }
    );
  }, [activeScreen, selectedAnimalId]);

  function showToast(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  function submitReport(event) {
    event.preventDefault();
    const urgent = report.urgency === "紧急";
    const id = `animal-${Date.now()}`;
    const newAnimal = {
      id,
      name: report.type === "狗" ? "新发现小狗" : "新发现小猫",
      type: report.type,
      trait: report.trait,
      status: report.urgency,
      urgency: urgent ? "urgent" : "normal",
      location: report.location,
      distance: "0.1km",
      lastSeen: "刚刚",
      image: `https://picsum.photos/seed/${encodeURIComponent(report.location + report.trait)}/480/360`,
      note: report.note,
      health: urgent ? "需要尽快确认" : "待现场复核",
      sightings: 1,
      followers: 0,
      tasks: urgent ? 1 : 0,
      coords: { top: `${36 + Math.round(Math.random() * 26)}%`, left: `${24 + Math.round(Math.random() * 48)}%` },
      updates: ["刚刚 你发布了新的现场线索。"],
    };

    setAnimals((current) => [newAnimal, ...current]);
    setSelectedAnimalId(id);
    setPosts((current) => [
      {
        id: `post-${id}`,
        title: `${report.location} 新增${report.type}线索`,
        body: report.note,
        image: newAnimal.image,
        kind: "线索",
      },
      ...current,
    ]);

    if (urgent) {
      setTasks((current) => [
        {
          id: `task-${id}`,
          animalId: id,
          title: `${newAnimal.name}需要现场确认`,
          priority: "紧急",
          detail: `${report.location}，请携带基础救助物资。`,
          status: "open",
        },
        ...current,
      ]);
    }

    setReport(blankReport);
    setActiveScreen("map");
    showToast("线索已发布，已同步到地图和社区动态。");
  }

  function acceptTask(taskId) {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, status: "mine", priority: "进行中" } : task))
    );
    showToast("任务已认领，请在完成后上传回执。");
  }

  function finishTask(taskId) {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, status: "done", priority: "完成" } : task))
    );
    showToast("回执已提交，管理员会同步动物档案。");
  }

  return (
    <main className="site-shell overflow-guard">
      <Hero selectedAnimal={selectedAnimal} setActiveScreen={setActiveScreen} />
      <MvpBento />
      <Prototype
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        filter={filter}
        setFilter={setFilter}
        animals={animals}
        filteredAnimals={filteredAnimals}
        selectedAnimal={selectedAnimal}
        setSelectedAnimalId={setSelectedAnimalId}
        report={report}
        setReport={setReport}
        submitReport={submitReport}
        tasks={tasks}
        acceptTask={acceptTask}
        finishTask={finishTask}
        posts={posts}
        impact={impact}
      />
      <Workflow />
      <DesignSystem />
      <footer className="footer">
        <h2>这已经不是静态展示，而是可演示的 MVP 闭环。</h2>
        <p>发布线索、筛选地图、查看档案、认领任务、完成回执和社区沉淀都能在本地原型中跑通。</p>
      </footer>
      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </main>
  );
}

function Hero({ selectedAnimal, setActiveScreen }) {
  return (
    <section className="hero chapter">
      <nav className="nav" aria-label="主导航">
        <a className="brand" href="#top" aria-label="流浪动物地图">
          <span className="brand-mark" />
          <span>流浪动物地图</span>
        </a>
        <div className="nav-links">
          <a href="#screens">页面</a>
          <a href="#workflow">流程</a>
          <a href="#system">系统</a>
        </div>
        <a className="nav-cta" href="#prototype">查看原型</a>
      </nav>

      <div className="hero-grid" id="top">
        <div className="hero-copy reveal-copy">
          <h1>
            让每一次发现，
            <span className="inline-photo" />
            都能被看见、跟进与温柔抵达。
          </h1>
          <p>一个为城市流浪动物建立实时线索、救助协作、投喂点维护和档案追踪的地图型 MVP。</p>
          <div className="hero-actions">
            <a className="button primary" href="#prototype">进入页面设计</a>
            <button className="button secondary" onClick={() => setActiveScreen("report")}>发布一条线索</button>
          </div>
        </div>
        <div className="hero-device motion-card">
          <PhoneFrame size="large">
            <MapPreview selectedAnimal={selectedAnimal} />
          </PhoneFrame>
          <div className="floating-note">
            <span>救助中</span>
            <strong>{selectedAnimal.name}的线索正在被附近志愿者跟进</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

function MvpBento() {
  const scrub = "首页地图负责发现，详情页负责判断，发布页负责结构化线索，任务页负责接力，社区页负责沉淀经验，个人页负责建立长期信任。";
  return (
    <section className="chapter" id="screens">
      <div className="section-heading scrub-words">
        <h2>一套 MVP 必须先完成救助现场的真实链路。</h2>
        <p>{scrub.split("").map((word, index) => <span className="scrub-word" key={`${word}-${index}`}>{word}</span>)}</p>
      </div>
      <div className="bento-grid">
        <article className="bento-card wide motion-card">
          <div>
            <h3>地图首页</h3>
            <p>实时点位、紧急等级、投喂点、底部线索抽屉，是所有行动的入口。</p>
          </div>
          <div className="mini-map">
            <span className="route" />
            <span className="dot d1" />
            <span className="dot d2" />
            <span className="dot d3" />
          </div>
        </article>
        <article className="bento-card tall image-card motion-card">
          <img src="https://picsum.photos/seed/rescue-volunteer-cat/720/980" alt="志愿者查看猫咪" />
          <div>
            <h3>动物档案</h3>
            <p>照片、位置、健康、最近动态和可信跟进记录。</p>
          </div>
        </article>
        <article className="bento-card motion-card">
          <h3>发布发现</h3>
          <p>3 步填写：位置、照片、状态。默认保护敏感地址。</p>
        </article>
        <article className="bento-card motion-card">
          <h3>救助任务</h3>
          <p>把“谁有空”变成“谁负责”，支持接单、转交和完成回执。</p>
        </article>
        <article className="bento-card wide soft motion-card">
          <h3>社区信息流</h3>
          <p>不是普通帖子流，而是围绕线索、领养、绝育、投喂维护的城市协作记录。</p>
        </article>
      </div>
    </section>
  );
}

function Prototype(props) {
  const { activeScreen, setActiveScreen } = props;
  return (
    <section className="prototype chapter" id="prototype">
      <div className="prototype-copy">
        <div>
          <h2>核心页面原型</h2>
          <p>点击页面名切换主屏。发布、认领、完成任务都会改变本地 UI 状态，适合 MVP 评审演示。</p>
        </div>
        <div className="screen-tabs" role="tablist" aria-label="页面切换">
          {tabs.map((tab) => (
            <button
              className={`tab ${activeScreen === tab.id ? "active" : ""}`}
              key={tab.id}
              onClick={() => setActiveScreen(tab.id)}
              type="button"
            >
              {tab.title}
            </button>
          ))}
        </div>
      </div>

      <div className="screen-stage">
        <aside className="screen-menu">
          {tabs.map((tab, index) => (
            <button
              className={`menu-item ${activeScreen === tab.id ? "active" : ""}`}
              key={tab.id}
              onClick={() => setActiveScreen(tab.id)}
              type="button"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{tab.menu}</strong>
              <small>{tab.desc}</small>
            </button>
          ))}
        </aside>
        <PhoneFrame>
          {activeScreen === "map" ? <MapScreen {...props} /> : null}
          {activeScreen === "detail" ? <DetailScreen {...props} /> : null}
          {activeScreen === "report" ? <ReportScreen {...props} /> : null}
          {activeScreen === "tasks" ? <TaskScreen {...props} /> : null}
          {activeScreen === "feed" ? <FeedScreen {...props} /> : null}
          {activeScreen === "profile" ? <ProfileScreen {...props} /> : null}
        </PhoneFrame>
      </div>
    </section>
  );
}

function PhoneFrame({ children, size = "" }) {
  return (
    <div className={`phone ${size}`}>
      <div className="phone-top">
        <span>09:41</span>
        <span>5G</span>
      </div>
      {children}
    </div>
  );
}

function MapPreview({ selectedAnimal }) {
  return (
    <div className="map-screen">
      <div className="map-line l1" />
      <div className="map-line l2" />
      <button className="pin p1 selected" aria-label="橘猫线索" type="button" />
      <button className="pin p2" aria-label="白狗线索" type="button" />
      <button className="pin p3 danger" aria-label="受伤动物线索" type="button" />
      <div className="map-search">搜索小区、公园、投喂点</div>
      <div className="bottom-sheet">
        <div className="sheet-handle" />
        <div className="sheet-title">
          <strong>附近线索</strong>
          <span>{selectedAnimal.distance} 内正在更新</span>
        </div>
        <AnimalRow animal={selectedAnimal} />
        <AnimalRow animal={initialAnimals[1]} />
      </div>
    </div>
  );
}

function MapScreen({ filter, setFilter, filteredAnimals, selectedAnimal, setSelectedAnimalId, setActiveScreen }) {
  return (
    <div className="app-screen active">
      <header className="app-header">
        <div>
          <small>当前位置 · 西湖区</small>
          <h3>附近线索</h3>
        </div>
        <button className="icon-button" type="button">⌕</button>
      </header>
      <div className="map-canvas">
        <span className="street s1" />
        <span className="street s2" />
        <span className="street s3" />
        {filteredAnimals.map((animal) => (
          <button
            className={`pin dynamic-pin ${animal.urgency === "urgent" ? "danger" : ""} ${selectedAnimal.id === animal.id ? "selected" : ""}`}
            key={animal.id}
            onClick={() => setSelectedAnimalId(animal.id)}
            style={animal.coords}
            type="button"
            aria-label={`${animal.name}线索`}
          />
        ))}
      </div>
      <div className="filter-row">
        {["全部", "紧急", "投喂点"].map((item) => (
          <button className={`chip ${filter === item ? "active" : ""}`} key={item} onClick={() => setFilter(item)} type="button">
            {item}
          </button>
        ))}
      </div>
      <div className="sheet-list">
        {filteredAnimals.map((animal) => (
          <button
            className={`animal-button ${selectedAnimal.id === animal.id ? "active" : ""}`}
            key={animal.id}
            onClick={() => {
              setSelectedAnimalId(animal.id);
              setActiveScreen("detail");
            }}
            type="button"
          >
            <AnimalRow animal={animal} />
          </button>
        ))}
      </div>
    </div>
  );
}

function AnimalRow({ animal }) {
  return (
    <div className="animal-row">
      <img src={animal.image} alt={`${animal.name}照片`} />
      <div>
        <strong>{animal.name} · {animal.trait}</strong>
        <p>{animal.lastSeen}，{animal.location}</p>
      </div>
      <span className={`status ${statusClass[animal.status] ?? "warm"}`}>{animal.status}</span>
    </div>
  );
}

function DetailScreen({ selectedAnimal, setActiveScreen }) {
  return (
    <div className="app-screen active">
      <img className="detail-cover" src={selectedAnimal.image} alt={`${selectedAnimal.name}档案封面`} />
      <div className="detail-body">
        <div className="detail-title">
          <h3>{selectedAnimal.name} · {selectedAnimal.trait}</h3>
          <span className={`status ${statusClass[selectedAnimal.status] ?? "warm"}`}>{selectedAnimal.status}</span>
        </div>
        <p>{selectedAnimal.note}</p>
        <div className="metric-row">
          <span><strong>{selectedAnimal.sightings}</strong>次目击</span>
          <span><strong>{selectedAnimal.followers}</strong>人关注</span>
          <span><strong>{selectedAnimal.tasks}</strong>项待办</span>
        </div>
        <div className="timeline">
          {selectedAnimal.updates.map((update) => {
            const [time, ...body] = update.split(" ");
            return <div key={update}><strong>{time}</strong><p>{body.join(" ")}</p></div>;
          })}
        </div>
        <button className="submit-button detail-action" onClick={() => setActiveScreen("tasks")} type="button">查看相关任务</button>
      </div>
    </div>
  );
}

function ReportScreen({ report, setReport, submitReport }) {
  function updateField(field, value) {
    setReport((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="app-screen active" onSubmit={submitReport}>
      <header className="app-header">
        <div>
          <small>3 步完成</small>
          <h3>发布发现</h3>
        </div>
        <button className="ghost-button" type="button" onClick={() => setReport(blankReport)}>清空</button>
      </header>
      <div className="upload-card">
        <span />
        <strong>添加现场照片</strong>
        <p>MVP 原型用自动生成的现场图模拟上传结果。</p>
      </div>
      <label className="field">动物类型
        <select value={report.type} onChange={(event) => updateField("type", event.target.value)}>
          <option>猫</option>
          <option>狗</option>
          <option>其他</option>
        </select>
      </label>
      <label className="field">外观特征
        <input value={report.trait} onChange={(event) => updateField("trait", event.target.value)} required />
      </label>
      <label className="field">发现位置
        <input value={report.location} onChange={(event) => updateField("location", event.target.value)} required />
      </label>
      <label className="field">紧急程度
        <select value={report.urgency} onChange={(event) => updateField("urgency", event.target.value)}>
          <option>待确认</option>
          <option>紧急</option>
        </select>
      </label>
      <label className="field">当前状态
        <textarea value={report.note} onChange={(event) => updateField("note", event.target.value)} required />
      </label>
      <button className="submit-button" type="submit">提交线索</button>
    </form>
  );
}

function TaskScreen({ tasks, selectedAnimal, acceptTask, finishTask }) {
  return (
    <div className="app-screen active">
      <header className="app-header">
        <div>
          <small>{selectedAnimal.name} · 可协作</small>
          <h3>救助任务</h3>
        </div>
        <button className="icon-button" type="button">↻</button>
      </header>
      {tasks.map((task) => (
        <div className={`task-card ${task.priority === "紧急" ? "urgent" : ""} ${task.status === "done" ? "done" : ""}`} key={task.id}>
          <span className={`status ${statusClass[task.priority] ?? "warm"}`}>{task.priority}</span>
          <h4>{task.title}</h4>
          <p>{task.detail}</p>
          {task.status === "open" ? <button onClick={() => acceptTask(task.id)} type="button">我能帮忙</button> : null}
          {task.status === "mine" ? <button onClick={() => finishTask(task.id)} type="button">上传完成回执</button> : null}
        </div>
      ))}
    </div>
  );
}

function FeedScreen({ posts }) {
  return (
    <div className="app-screen active">
      <header className="app-header">
        <div>
          <small>城市协作</small>
          <h3>社区动态</h3>
        </div>
        <button className="ghost-button" type="button">筛选</button>
      </header>
      {posts.map((post) => (
        <article className={`feed-card ${post.image ? "" : "compact"}`} key={post.id}>
          {post.image ? <img src={post.image} alt={post.title} /> : null}
          <span className="feed-kind">{post.kind}</span>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </article>
      ))}
    </div>
  );
}

function ProfileScreen({ impact }) {
  return (
    <div className="app-screen active">
      <header className="profile-hero">
        <img src="https://picsum.photos/seed/volunteer-profile/160/160" alt="志愿者头像" />
        <div>
          <small>认证志愿者</small>
          <h3>林夏</h3>
          <p>杭州 · 西湖区</p>
        </div>
      </header>
      <div className="impact-grid">
        <span><strong>{impact.sightings}</strong>次线索沉淀</span>
        <span><strong>{impact.openTasks}</strong>项待协作</span>
        <span><strong>{impact.doneTasks}</strong>个回执完成</span>
      </div>
      <div className="profile-list">
        <button type="button">我的关注动物<span>{impact.posts}</span></button>
        <button type="button">任务回执<span>{impact.doneTasks}</span></button>
        <button type="button">可信身份资料<span>已认证</span></button>
      </div>
    </div>
  );
}

function Workflow() {
  return (
    <section className="workflow chapter" id="workflow">
      <div className="pin-layout">
        <div className="pin-title">
          <h2>从“看见”到“被照顾”，每一步都能被接住。</h2>
          <p>产品核心不是地图本身，而是把分散的善意变成可执行、可交接、可复盘的行动。</p>
        </div>
        <div className="workflow-list">
          {[
            ["发现", "发布位置、照片与状态", "默认模糊精确地址，减少对动物的二次打扰。"],
            ["判断", "社区确认紧急程度", "将普通目击、投喂维护、受伤救助分流处理。"],
            ["接力", "任务被附近志愿者认领", "每个任务都有负责人、时间、物资需求与完成回执。"],
            ["沉淀", "形成动物长期档案", "便于绝育、领养、医疗复查和投喂点管理。"],
          ].map(([label, title, body]) => (
            <article className="stack-card" key={label}>
              <span>{label}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DesignSystem() {
  return (
    <section className="system chapter" id="system">
      <h2>设计系统</h2>
      <div className="system-grid">
        <div>
          <h3>视觉气质</h3>
          <p>深色地图、暖色行动按钮、柔和玻璃层级，把“救助现场”的紧迫感和温度放在同一套系统里。</p>
        </div>
        <div>
          <h3>MVP 页面</h3>
          <p>地图首页、动物档案、发布发现、救助任务、社区协作、个人影响六个页面足够跑通第一版闭环。</p>
        </div>
        <div>
          <h3>关键组件</h3>
          <p>地图 Pin、底部抽屉、动物信息行、任务卡、发布表单、影响力数据、状态标签。</p>
        </div>
      </div>
    </section>
  );
}

export default App;
