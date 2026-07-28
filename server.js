const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const graphData = generateGraphData();

function generateGraphData() {
    const nodes = [];
    const edges = [];

    nodes.push({
        id: 'R001',
        label: '陆羽',
        type: '核心人物',
        description: '世称茶圣，隐居湖州杼山，编撰《茶经》，开创中华茶道体系',
        era: '唐代',
        birth: '733',
        native: '复州竟陵',
        org: '湖州杼山茶院'
    });

    const people = [
        { id: 'R002', name: '皎然', era: '唐代', org: '杼山妙喜寺', desc: '唐代诗僧、茶僧，深耕湖州茶道，创作大量茶诗，弘扬禅茶文化' },
        { id: 'R003', name: '张全镇', era: '当代', org: '长兴紫笋茶文化书画院', desc: '茶文化书画家，深耕紫笋茶主题创作，获重阳书画展奖项' },
        { id: 'R004', name: '茶砚居士', era: '当代', org: '湖州陆羽茶文化研究会', desc: '湖州茶文化研究者，专注《茶经》文献整理与地方茶史考据' },
        { id: 'R005', name: '茗清女史', era: '当代', org: '安吉白茶文化苑', desc: '白茶文化研究员，研究安吉白茶制作技艺与产业发展' },
        { id: 'R006', name: '顾渚山人', era: '当代', org: '长兴非遗保护中心', desc: '紫笋茶非遗传承人，掌握长兴紫笋茶传统制作技艺' },
        { id: 'R007', name: '沈吴兴', era: '现代', org: '湖州文史研究室', desc: '湖州茶俗整理学者，编撰地方茶俗、茶文地方文献' },
        { id: 'R008', name: '陆苕溪', era: '当代', org: '德清茶文化研究中心', desc: '德清茶文化研究者，梳理莫干黄芽地方茶业历史' },
        { id: 'R009', name: '释禅茶', era: '唐代', org: '湖州古刹茶事堂', desc: '唐代禅茶践行者，辅佐皎然推广湖州禅茶礼仪' },
        { id: 'R010', name: '叶鸿渐', era: '当代', org: '湖州茶文化研究院', desc: '陆羽文化研究学者，主编陆羽诞辰纪念文集' }
    ];

    people.forEach(p => {
        nodes.push({
            id: p.id,
            label: p.name,
            type: '人物',
            description: p.desc,
            era: p.era,
            org: p.org
        });
        edges.push({ source: 'R001', target: p.id, relationship: '好友/同好' });
    });

    const orgs = [
        { id: 'J001', name: '湖州陆羽茶文化研究会', addr: '湖州市吴兴区', desc: '专注陆羽文化、湖州茶文化研究、书画创作与学术交流' },
        { id: 'J002', name: '安吉白茶文化苑', addr: '湖州市安吉县', desc: '集白茶研究、文化展示、品饮体验于一体的白茶文化基地' },
        { id: 'J003', name: '长兴紫笋茶文化书画院', addr: '湖州市长兴县', desc: '聚焦紫笋茶主题书画、书法创作与赛事展览' },
        { id: 'J004', name: '长兴非遗保护中心', addr: '湖州市长兴县', desc: '负责紫笋茶制作技艺等茶文化非遗项目保护与传承' },
        { id: 'J005', name: '德清茶文化研究中心', addr: '湖州市德清县', desc: '深耕德清茶史、莫干黄芽、地方茶礼文化研究' },
        { id: 'J011', name: '江南禅茶研究院', addr: '湖州市妙喜寺片区', desc: '挖掘唐代皎然禅茶文化，传承湖州禅茶礼仪' },
        { id: 'J032', name: '湖州妙喜寺古茶堂', addr: '湖州市杼山', desc: '唐代皎然修行地，传统禅茶修习与古法饮茶传承' }
    ];

    orgs.forEach(o => {
        nodes.push({
            id: o.id,
            label: o.name,
            type: '机构',
            address: o.addr,
            description: o.desc
        });
        if (o.id === 'J001' || o.id === 'J011' || o.id === 'J032') {
            edges.push({ source: 'R001', target: o.id, relationship: '相关机构' });
        }
    });

    const events = [
        { id: 'S001', name: '湖州茶文化十年发展梳理总结', time: '2011-2020', desc: '系统梳理十年间湖州茶产业、茶文化、茶文旅发展成果' },
        { id: 'S003', name: '第十届国际茶文化研讨会暨长兴首届陆羽茶文化节', time: '2012', desc: '汇聚全国茶学者，开展学术研讨、文化展演' },
        { id: 'S004', name: '陆羽诞生1270周年系列茶文化纪念活动', time: '2013', desc: '开展祭祀、研讨、展览，弘扬茶圣文化' },
        { id: 'S007', name: '皎然诞辰1300周年全国茶文化纪念研讨活动', time: '2020', desc: '研讨禅茶文化，传承皎然茶道思想' },
        { id: 'S018', name: '第三届中国重阳茶文化书画作品展评', time: '2021', desc: '聚焦紫笋茶文化书法创作' }
    ];

    events.forEach(e => {
        nodes.push({
            id: e.id,
            label: e.name,
            type: '事件',
            time: e.time,
            description: e.desc
        });
        if (e.id === 'S003' || e.id === 'S004') {
            edges.push({ source: 'R001', target: e.id, relationship: '纪念活动' });
        }
    });

    const places = [
        { id: 'D001', name: '湖州市', level: '地级市', desc: '唐代为吴兴郡，陆羽隐居著书，千年茶文化核心属地' },
        { id: 'D002', name: '吴兴区', level: '市辖区', desc: '古属乌程，杼山所在地，陆羽《茶经》核心编撰地' },
        { id: 'D003', name: '长兴县', level: '县', desc: '唐代顾渚山贡茶产地，首届陆羽茶文化节举办地' },
        { id: 'D004', name: '安吉县', level: '县', desc: '中国白茶核心产区，安吉白茶文化发源地' },
        { id: 'D005', name: '德清县', level: '县', desc: '皎然修行属地，莫干黄芽产地，浙北传统茶礼传承地' },
        { id: 'D006', name: '杼山', level: '村级文旅地标', desc: '唐代陆羽墓葬遗址、皎然妙喜寺所在地' },
        { id: 'D007', name: '顾渚山', level: '乡村名山', desc: '唐代皇家紫笋贡茶基地，长兴紫笋茶文化核心圣地' },
        { id: 'D010', name: '妙喜寺遗址', level: '古迹地标', desc: '唐代诗僧皎然修行弘法之地，湖州禅茶文化发源地' }
    ];

    places.forEach(p => {
        nodes.push({
            id: p.id,
            label: p.name,
            type: '地名',
            level: p.level,
            description: p.desc
        });
        if (p.id === 'D001' || p.id === 'D002' || p.id === 'D006' || p.id === 'D010') {
            edges.push({ source: 'R001', target: p.id, relationship: '相关地点' });
        }
    });

    edges.push({ source: 'R002', target: 'J011', relationship: '相关机构' });
    edges.push({ source: 'R002', target: 'J032', relationship: '相关机构' });
    edges.push({ source: 'R002', target: 'D010', relationship: '相关地点' });
    edges.push({ source: 'R002', target: 'S007', relationship: '相关事件' });

    edges.push({ source: 'R003', target: 'J003', relationship: '相关机构' });
    edges.push({ source: 'R003', target: 'S018', relationship: '相关事件' });

    edges.push({ source: 'R004', target: 'J001', relationship: '相关机构' });
    edges.push({ source: 'R005', target: 'J002', relationship: '相关机构' });
    edges.push({ source: 'R006', target: 'J004', relationship: '相关机构' });
    edges.push({ source: 'R008', target: 'J005', relationship: '相关机构' });
    edges.push({ source: 'R009', target: 'J032', relationship: '相关机构' });

    edges.push({ source: 'D007', target: 'D003', relationship: '位于' });
    edges.push({ source: 'D006', target: 'D002', relationship: '位于' });
    edges.push({ source: 'D010', target: 'D006', relationship: '位于' });

    return { nodes, edges };
}

app.get('/api/graph', (req, res) => {
    res.json(graphData);
});

app.get('/api/nodes', (req, res) => {
    const { type } = req.query;
    let filteredNodes = graphData.nodes;
    
    if (type && type !== 'all') {
        filteredNodes = graphData.nodes.filter(n => n.type === type || n.type === '核心人物');
    }
    
    res.json({ nodes: filteredNodes });
});

app.get('/api/nodes/:id', (req, res) => {
    const { id } = req.params;
    const node = graphData.nodes.find(n => n.id === id);
    
    if (node) {
        const relatedEdges = graphData.edges.filter(e => e.source === id || e.target === id);
        const relatedNodes = [];
        
        relatedEdges.forEach(e => {
            const relatedId = e.source === id ? e.target : e.source;
            const relatedNode = graphData.nodes.find(n => n.id === relatedId);
            if (relatedNode) {
                relatedNodes.push({
                    node: relatedNode,
                    relationship: e.relationship,
                    direction: e.source === id ? 'outgoing' : 'incoming'
                });
            }
        });
        
        res.json({ node, related: relatedNodes });
    } else {
        res.status(404).json({ error: '节点不存在' });
    }
});

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
    console.log(`湖州茶文化知识图谱API服务运行在 http://localhost:${PORT}`);
    console.log(`API端点: http://localhost:${PORT}/api/graph`);
    console.log('');
    console.log('功能说明:');
    console.log('- GET /api/graph 获取完整图谱数据');
    console.log('- GET /api/nodes 获取节点列表(可按type筛选)');
    console.log('- GET /api/nodes/:id 获取单个节点详情及关联节点');
    console.log('');
    console.log('节点类型: 核心人物, 人物, 机构, 事件, 地名');
});
