import React, { useMemo, useState } from "react";
import {
  Building2,
  BadgeCheck,
  Landmark,
  ShieldAlert,
  Briefcase,
  Users,
  Network,
  FileText,
  Search,
  ChevronRight,
  CircleAlert,
  Factory,
  FlaskConical,
  MapPin,
  CalendarDays,
  UserCircle2,
  Wallet,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

const profile = {
  companyName: "合肥智链科技有限公司",
  creditCode: "91340100MA8XXXXXXX",
  rating: "AA",
  ratingLabel: "优秀",
  legalRep: "张明远",
  status: "存续",
  established: "2018-05-16",
  area: "安徽省合肥市高新区",
  registeredCapital: "5000 万元",
  paidInCapital: "3200 万元",
  park: "合肥高新区创新产业园",
  industry: "软件和信息技术服务业",
  strategicIndustry: "新一代信息技术产业",
  techRecognition: ["高新技术企业", "专精特新中小企业", "科技型中小企业"],
  summary:
    "企业聚焦产业数据智能、知识图谱与科技成果转化服务，形成了以企业画像、产业分析、成果匹配和知识产权服务为核心的产品矩阵，在区域产业数字化服务领域具备较强成长性。",
};

const scoreData = [
  { subject: "研发实力", company: 86, avg: 70 },
  { subject: "市场竞争力", company: 78, avg: 66 },
  { subject: "技术转化力", company: 82, avg: 61 },
  { subject: "技术先进性", company: 88, avg: 68 },
  { subject: "行业潜力", company: 84, avg: 72 },
];

const metrics = [
  { label: "股东", value: 4, icon: Users },
  { label: "对外投资", value: 6, icon: Network },
  { label: "知识产权", value: 128, icon: BadgeCheck },
  { label: "有效资质", value: 13, icon: FileText },
  { label: "融资事件", value: 3, icon: Landmark },
  { label: "风险事项", value: 5, icon: ShieldAlert },
];

const shareholders = [
  { name: "合肥智产控股有限公司", amount: "2200", date: "2018-05-10", ratio: "44%", paid: "1800" },
  { name: "安徽创新投资合伙企业", amount: "1500", date: "2020-08-12", ratio: "30%", paid: "900" },
  { name: "张明远", amount: "900", date: "2018-05-10", ratio: "18%", paid: "400" },
  { name: "李欣然", amount: "400", date: "2021-03-21", ratio: "8%", paid: "100" },
];

const investments = [
  { name: "安徽智链工业软件有限公司", status: "存续", ratio: "60%", amount: "1200", date: "2023-05-08", industry: "工业软件" },
  { name: "合肥科创服务有限公司", status: "存续", ratio: "30%", amount: "500", date: "2022-09-16", industry: "科技服务" },
  { name: "芜湖产业数据研究院有限公司", status: "存续", ratio: "20%", amount: "300", date: "2024-03-27", industry: "数据服务" },
];

const financeTrend = [
  { year: "2022", income: 8200, asset: 10800 },
  { year: "2023", income: 11600, asset: 14500 },
  { year: "2024", income: 15800, asset: 18600 },
  { year: "2025", income: 20300, asset: 24100 },
];

const qualificationList = [
  { name: "高新技术企业证书", no: "GR2024XXXXXX", issuer: "安徽省科技厅", start: "2024-11-12", end: "2027-11-12" },
  { name: "ISO9001质量管理体系认证", no: "QMS-2025-31XX", issuer: "认证认可机构", start: "2025-02-16", end: "2028-02-16" },
  { name: "软件企业证书", no: "RQ-2024-88XX", issuer: "软件行业协会", start: "2024-06-01", end: "2027-06-01" },
];

const industryDistribution = [
  { level: "AAA", count: 18 },
  { level: "AA", count: 42 },
  { level: "A", count: 71 },
  { level: "B", count: 36 },
  { level: "C", count: 13 },
];

const scaleDistribution = [
  { name: "5亿以上", value: 14 },
  { name: "1-5亿", value: 31 },
  { name: "5000万-1亿", value: 40 },
  { name: "1000万-5000万", value: 62 },
  { name: "1000万以下", value: 33 },
];

const ipTypeData = [
  { name: "专利", value: 74 },
  { name: "商标", value: 21 },
  { name: "软著", value: 28 },
  { name: "作品著作权", value: 5 },
];

const patentStatusData = [
  { name: "发明授权", value: 18 },
  { name: "发明申请中", value: 12 },
  { name: "实用新型", value: 31 },
  { name: "外观设计", value: 7 },
  { name: "终止/失效", value: 6 },
];

const patentFields = [
  { field: "产业知识图谱", count: 18, ratio: "24.3%", desc: "面向产业链语义建模与关系推理" },
  { field: "企业信用评估", count: 16, ratio: "21.6%", desc: "企业风险识别与信用评分算法" },
  { field: "科技成果匹配", count: 14, ratio: "18.9%", desc: "成果与企业需求智能匹配" },
  { field: "知识产权分析", count: 13, ratio: "17.6%", desc: "专利价值评估与技术路线挖掘" },
  { field: "数据治理", count: 13, ratio: "17.6%", desc: "产业数据清洗、标准化与质量控制" },
];

const rAndDTeam = [
  { name: "周晨", role: "研发总监", edu: "硕士 / 计算机科学", result: "主导 8 项发明专利，负责企业画像引擎架构" },
  { name: "陈诺", role: "高级算法工程师", edu: "博士 / 人工智能", result: "负责产业知识图谱与大模型推理模块" },
  { name: "汪琪", role: "产品技术负责人", edu: "本科 / 软件工程", result: "推动成果匹配平台落地，参与 6 项软著研发" },
];

const risks = [
  { type: "司法风险", title: "被执行信息", level: "中", detail: "历史被执行案件 1 件，已结案" },
  { type: "经营风险", title: "行政处罚", level: "低", detail: "近三年无重大处罚，仅有 1 条一般性整改记录" },
  { type: "知识产权风险", title: "专利无效", level: "低", detail: "无核心专利被宣告无效记录" },
  { type: "税务风险", title: "欠税公告", level: "低", detail: "暂无欠税公告信息" },
  { type: "诉讼风险", title: "裁判文书", level: "中", detail: "合同纠纷 2 件，均已调解" },
];

const COLORS = ["#1d4ed8", "#3b82f6", "#60a5fa", "#93c5fd", "#0ea5e9", "#38bdf8"];

const sections = [
  { key: "overview", label: "企业概况", icon: Building2 },
  { key: "basic", label: "基本信息", icon: Users },
  { key: "operation", label: "经营分析", icon: Briefcase },
  { key: "industry", label: "行业/产业分析", icon: Factory },
  { key: "innovation", label: "创新能力", icon: FlaskConical },
  { key: "risk", label: "风险分析", icon: ShieldAlert },
];

function Badge({ children, type = "default" }) {
  return <span className={`badge ${type}`}>{children}</span>;
}

function Button({ children, primary = false }) {
  return <button className={`btn ${primary ? "primary" : ""}`}>{children}</button>;
}

function SectionTitle({ icon: Icon, title, desc }) {
  return (
    <div className="section-title-wrap">
      <div className="section-bar" />
      <div className="section-icon-box">
        <Icon size={18} />
      </div>
      <div>
        <h2>{title}</h2>
        {desc ? <p>{desc}</p> : null}
      </div>
    </div>
  );
}

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function QuickStat({ icon: Icon, label, value }) {
  return (
    <div className="quick-stat">
      <div className="quick-stat-icon">
        <Icon size={16} />
      </div>
      <div>
        <div className="small-muted">{label}</div>
        <div className="quick-stat-value">{value}</div>
      </div>
    </div>
  );
}

function SummaryMetricCard({ label, value, icon: Icon }) {
  return (
    <div className="metric-card">
      <div className="metric-topline" />
      <div className="metric-inner">
        <div>
          <div className="small-muted">{label}</div>
          <div className="metric-value">{value}</div>
        </div>
        <div className="metric-icon">
          <Icon size={18} />
        </div>
      </div>
    </div>
  );
}

function InfoGrid() {
  const rows = [
    ["统一社会信用代码", profile.creditCode],
    ["法定代表人", profile.legalRep],
    ["登记状态", profile.status],
    ["成立日期", profile.established],
    ["所属地区", profile.area],
    ["注册资本", profile.registeredCapital],
    ["实缴资本", profile.paidInCapital],
    ["所属园区", profile.park],
    ["所属行业", profile.industry],
    ["国家战略新兴产业", profile.strategicIndustry],
  ];

  return (
    <div className="info-grid">
      {rows.map(([k, v]) => (
        <div key={k} className="info-item">
          <div className="small-muted">{k}</div>
          <div className="info-value">{v}</div>
        </div>
      ))}
    </div>
  );
}

function DataTable({ headers, rows, linkCol = 0 }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, i) => (
                <td key={i} className={i === linkCol ? "link-cell" : ""}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const [keyword, setKeyword] = useState("");

  const filteredRisks = useMemo(() => {
    if (!keyword.trim()) return risks;
    return risks.filter((item) => `${item.type}${item.title}${item.detail}`.includes(keyword));
  }, [keyword]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <div className="brand-logo">
              <Building2 size={18} />
            </div>
            <div>
              <div className="brand-sub">企业画像平台</div>
              <div className="brand-title">企业详情页</div>
            </div>
          </div>

          <div className="global-search">
            <Search size={16} className="search-icon" />
            <input placeholder="搜索企业名称 / 统一社会信用代码 / 关键词" />
          </div>

          <div className="topbar-actions">
            <Button>导出画像</Button>
            <Button primary>更新数据</Button>
          </div>
        </div>
      </header>

      <div className="container page-body">
        <div className="breadcrumb">
          <span>企业库</span>
          <ChevronRight size={14} />
          <span>企业画像</span>
          <ChevronRight size={14} />
          <strong>{profile.companyName}</strong>
        </div>

        <Card className="hero-card">
          <div className="hero-top">
            <div className="hero-main">
              <div className="hero-tags">
                <Badge>科创等级 {profile.rating}</Badge>
                <Badge type="success">{profile.status}</Badge>
                <Badge type="light">高新技术企业</Badge>
              </div>

              <div className="hero-heading">
                <h1>{profile.companyName}</h1>
                <span className="hero-heading-tag">企业画像报告</span>
              </div>

              <p className="hero-summary">{profile.summary}</p>

              <div className="hero-tags wrap-gap">
                {profile.techRecognition.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>

            <div className="hero-side">
              <QuickStat icon={CalendarDays} label="成立时间" value="2018-05-16" />
              <QuickStat icon={Wallet} label="注册资本" value="5000 万元" />
              <QuickStat icon={MapPin} label="所属地区" value="合肥高新区" />
              <QuickStat icon={UserCircle2} label="法定代表人" value={profile.legalRep} />
            </div>
          </div>

          <div className="metrics-grid">
            {metrics.map((item) => (
              <SummaryMetricCard key={item.label} {...item} />
            ))}
          </div>
        </Card>

        <div className="content-layout">
          <aside className="sidebar">
            <div className="sidebar-title">目录导航</div>
            <div className="sidebar-list">
              {sections.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.key;
                return (
                  <button
                    key={item.key}
                    className={`sidebar-item ${active ? "active" : ""}`}
                    onClick={() => setActiveSection(item.key)}
                  >
                    <div className="sidebar-item-left">
                      <div className="sidebar-item-icon">
                        <Icon size={16} />
                      </div>
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight size={16} />
                  </button>
                );
              })}
            </div>

            <div className="sidebar-note">
              当前版本是纯 JSX + CSS 工程，删除了 shadcn 依赖，复制到本地后安装依赖即可直接运行。
            </div>
          </aside>

          <main className="main-content">
            {activeSection === "overview" && (
              <Card className="section-card">
                <div className="section-header">
                  <SectionTitle icon={Building2} title="企业概况" desc="展示企业基础档案、科创能力评价和企业综述。" />
                </div>
                <div className="section-body-inner">
                  <InfoGrid />

                  <div className="two-col-grid">
                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>科创能力雷达</strong>
                        <Badge>企业 vs 行业均值</Badge>
                      </div>
                      <div className="chart-box">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart data={scoreData} outerRadius="72%">
                            <PolarGrid gridType="polygon" />
                            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: "#475569" }} />
                            <Radar name="企业" dataKey="company" stroke="#2563eb" fill="#2563eb" fillOpacity={0.22} />
                            <Radar name="行业均值" dataKey="avg" stroke="#93c5fd" fill="#93c5fd" fillOpacity={0.2} />
                            <Tooltip />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="inner-panel soft-bg">
                      <div className="panel-head">
                        <strong>企业综述</strong>
                      </div>
                      <p className="panel-text">
                        {profile.companyName}
                        已形成“产业数据底座 + 企业画像分析 + 成果转化匹配 + 风险监测服务”的综合服务能力，在区域科技服务企业中表现出较强的技术先进性与成果转化力。当前企业股东结构较稳定，主要资质较完整，知识产权储备较充足，整体风险处于可控范围。
                      </p>

                      <div className="progress-list">
                        {scoreData.map((item) => (
                          <div key={item.subject} className="progress-row">
                            <div className="progress-label">
                              <span>{item.subject}</span>
                              <span>{item.company} / 100</span>
                            </div>
                            <div className="progress-bar">
                              <span style={{ width: `${item.company}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeSection === "basic" && (
              <Card className="section-card">
                <div className="section-header">
                  <SectionTitle icon={Users} title="基本信息" desc="包括实际控制人、股东结构、对外投资、变更记录与人员信息。" />
                </div>
                <div className="section-body-inner">
                  <div className="basic-top-grid">
                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>实际控制人</strong>
                      </div>
                      <div className="stack-list">
                        <div className="info-item soft-fill">
                          <div className="small-muted">实际控制人</div>
                          <div className="info-value">安徽智产控股集团有限公司</div>
                        </div>
                        <div className="info-item soft-fill">
                          <div className="small-muted">总持股比例</div>
                          <div className="info-value">58.0%</div>
                          <div className="tiny-muted">直接持股 44.0% · 间接持股 14.0%</div>
                        </div>
                        <div className="info-item soft-fill">
                          <div className="small-muted">关系链</div>
                          <div className="relation-text">
                            路径1：安徽智产控股集团 → 合肥智产控股有限公司 → 本企业
                            <br />
                            路径2：安徽智产控股集团 → 安徽创新投资合伙企业 → 本企业
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="inner-panel span-2">
                      <div className="panel-head">
                        <strong>股东信息</strong>
                      </div>
                      <DataTable
                        headers={["股东名称", "认缴出资额(万元)", "认缴日期", "股权占比", "实缴出资额(万元)"]}
                        rows={shareholders.map((i) => [i.name, i.amount, i.date, i.ratio, i.paid])}
                      />
                    </div>
                  </div>

                  <div className="inner-panel mt-18">
                    <div className="panel-head">
                      <strong>对外投资信息</strong>
                    </div>
                    <DataTable
                      headers={["被投企业", "状态", "出资比例", "出资额(万元)", "出资时间", "行业"]}
                      rows={investments.map((i) => [i.name, i.status, i.ratio, i.amount, i.date, i.industry])}
                    />
                  </div>
                </div>
              </Card>
            )}

            {activeSection === "operation" && (
              <Card className="section-card">
                <div className="section-header">
                  <SectionTitle icon={Briefcase} title="经营分析" desc="展示财务总览、历史沿革、融资历史和资质证书。" />
                </div>
                <div className="section-body-inner">
                  <div className="five-grid">
                    {[
                      ["纳税等级", "A级"],
                      ["纳税人类型", "增值税一般纳税人"],
                      ["销售收入区间", "1亿~5亿"],
                      ["利润区间", "1000万~5000万"],
                      ["资产负债率区间", "0%~30%"],
                    ].map(([k, v]) => (
                      <div key={k} className="info-item soft-fill">
                        <div className="small-muted">{k}</div>
                        <div className="info-value">{v}</div>
                      </div>
                    ))}
                  </div>

                  <div className="two-col-grid mt-18">
                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>历史沿革</strong>
                        <span className="small-muted">收入、利润与资产趋势</span>
                      </div>
                      <div className="chart-box">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={financeTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip />
                            <Area type="monotone" dataKey="income" stroke="#2563eb" fill="#dbeafe" />
                            <Area type="monotone" dataKey="asset" stroke="#60a5fa" fill="#eff6ff" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>融资历史</strong>
                        <span className="small-muted">最近一次融资：2024 年 B 轮</span>
                      </div>
                      <div className="stack-list">
                        {[
                          ["Pre-A轮", "500 万", "2021-06-10"],
                          ["A轮", "3000 万", "2023-04-20"],
                          ["B轮", "8000 万", "2024-11-08"],
                        ].map(([round, money, date]) => (
                          <div key={round} className="info-item soft-fill">
                            <div className="row-between">
                              <div className="info-value plain">{round}</div>
                              <Badge type="light">{date}</Badge>
                            </div>
                            <div className="tiny-muted mt-8">融资金额：{money}</div>
                            <div className="tiny-muted">投资机构：省级产业基金 / 市场化投资机构</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="inner-panel mt-18">
                    <div className="panel-head">
                      <strong>资质证书</strong>
                    </div>
                    <DataTable
                      headers={["证书名称", "证书编号", "发证单位", "发证日期", "截止日期"]}
                      rows={qualificationList.map((i) => [i.name, i.no, i.issuer, i.start, i.end])}
                      linkCol={-1}
                    />
                  </div>
                </div>
              </Card>
            )}

            {activeSection === "industry" && (
              <Card className="section-card">
                <div className="section-header">
                  <SectionTitle icon={Factory} title="行业 / 产业分析" desc="突出同行业科创等级分布、区域比较和经营规模定位。" />
                </div>
                <div className="section-body-inner">
                  <div className="two-col-grid">
                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>同行业科创等级分布</strong>
                      </div>
                      <div className="chart-box chart-md">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={industryDistribution}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="level" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>经营规模分布</strong>
                      </div>
                      <div className="chart-box chart-md">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={scaleDistribution} dataKey="value" nameKey="name" outerRadius={95} innerRadius={48}>
                              {scaleDistribution.map((_, i) => (
                                <Cell key={i} fill={COLORS[i % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  <div className="inner-panel mt-18">
                    <div className="panel-head">
                      <strong>科创能力比较</strong>
                      <span className="small-muted">目标企业 vs 行业平均值 vs 区域同行业平均值</span>
                    </div>
                    <DataTable
                      headers={["科创维度", "目标企业", "行业平均值", "区域平均值", "头部企业均值", "对比结论"]}
                      rows={[
                        ["研发实力", 86, 70, 68, 91, "高于行业均值，仍低于头部企业"],
                        ["市场竞争力", 78, 66, 64, 88, "区域竞争力较强"],
                        ["技术转化力", 82, 61, 59, 90, "成果转化表现突出"],
                        ["技术先进性", 88, 68, 65, 93, "技术领先性明显"],
                        ["行业潜力", 84, 72, 71, 89, "处于成长赛道"],
                      ]}
                      linkCol={-1}
                    />
                  </div>
                </div>
              </Card>
            )}

            {activeSection === "innovation" && (
              <Card className="section-card">
                <div className="section-header">
                  <SectionTitle icon={FlaskConical} title="创新能力分析" desc="涵盖科技认定、知识产权结构、高价值专利、研发团队与成果应用。" />
                </div>
                <div className="section-body-inner">
                  <div className="two-col-grid">
                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>知识产权类型</strong>
                      </div>
                      <div className="chart-box chart-md">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={ipTypeData} dataKey="value" nameKey="name" outerRadius={95}>
                              {ipTypeData.map((_, i) => (
                                <Cell key={i} fill={COLORS[i % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>专利状态分布</strong>
                      </div>
                      <div className="chart-box chart-md">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={patentStatusData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-12} textAnchor="end" height={60} />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  <div className="inner-panel mt-18">
                    <div className="panel-head">
                      <strong>专利涉及技术领域</strong>
                    </div>
                    <DataTable
                      headers={["技术领域", "专利数量", "占比", "技术布局重点"]}
                      rows={patentFields.map((i) => [i.field, i.count, i.ratio, i.desc])}
                    />
                  </div>

                  <div className="two-col-grid mt-18">
                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>核心研发团队</strong>
                      </div>
                      <div className="stack-list">
                        {rAndDTeam.map((item) => (
                          <div key={item.name} className="info-item soft-fill">
                            <div className="row-between">
                              <div>
                                <div className="info-value plain">{item.name}</div>
                                <div className="tiny-muted">{item.role} · {item.edu}</div>
                              </div>
                              <Badge>核心成员</Badge>
                            </div>
                            <div className="team-desc">{item.result}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="inner-panel">
                      <div className="panel-head">
                        <strong>创新成果应用</strong>
                        <span className="small-muted">支持专利转让 / 质押 / 许可切换展示</span>
                      </div>
                      <div className="stack-list">
                        {[
                          ["专利转让", "3 项", "主要用于优化知识产权布局与成果变现"],
                          ["专利质押", "2 次", "累计质押金额 1200 万元，用于研发投入"],
                          ["专利许可", "4 次", "扩大技术影响力，形成持续许可收益"],
                        ].map(([title, value, desc], index) => (
                          <div key={title} className="info-item soft-fill">
                            <div className="row-between">
                              <div className="result-title">
                                <span className="result-index">{index + 1}</span>
                                {title}
                              </div>
                              <div className="result-value">{value}</div>
                            </div>
                            <div className="team-desc">{desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeSection === "risk" && (
              <Card className="section-card">
                <div className="section-header">
                  <SectionTitle icon={ShieldAlert} title="风险分析" desc="围绕司法风险、经营风险、税务风险和知识产权风险进行可视化展示。" />
                </div>
                <div className="section-body-inner">
                  <div className="risk-top-grid">
                    <div className="risk-summary">
                      <div className="risk-summary-title">
                        <CircleAlert size={16} />
                        当前综合风险等级
                      </div>
                      <div className="risk-summary-value">中低风险</div>
                      <p>
                        近三年整体风险事项较少，未发现重大失信、欠税或核心知识产权失效等高危记录，建议持续关注诉讼和经营合规动态。
                      </p>
                    </div>

                    <div className="search-panel">
                      <div className="global-search small">
                        <Search size={16} className="search-icon" />
                        <input
                          placeholder="搜索风险类型 / 风险描述"
                          value={keyword}
                          onChange={(e) => setKeyword(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="risk-grid">
                    {filteredRisks.map((item) => (
                      <div key={item.title} className="risk-card">
                        <div className="row-between top-align">
                          <div>
                            <div className="small-muted">{item.type}</div>
                            <div className="risk-card-title">{item.title}</div>
                          </div>
                          <span className={`risk-badge ${item.level === "中" ? "mid" : "low"}`}>
                            {item.level}风险
                          </span>
                        </div>
                        <p className="risk-detail">{item.detail}</p>
                        <div className="risk-note">
                          建议增加“发生时间、处置进度、影响范围、是否已消除”字段，使页面更贴近企业信息平台的风险看板风格。
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
