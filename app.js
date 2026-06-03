const { useState, useEffect } = React;

// 导航栏组件
function Navbar({ currentPage, setCurrentPage }) {
    return (
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <h1 className="text-xl font-bold text-primary">税案洞察</h1>
                        </div>
                        <div className="hidden md:ml-6 md:flex md:space-x-8">
                            <button
                                onClick={() => setCurrentPage('home')}
                                className={`${currentPage === 'home' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                            >
                                首页
                            </button>
                            <button
                                onClick={() => setCurrentPage('upload')}
                                className={`${currentPage === 'upload' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                            >
                                上传文书
                            </button>
                            <button
                                onClick={() => setCurrentPage('analysis')}
                                className={`${currentPage === 'analysis' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                            >
                                数据分析
                            </button>
                            <button
                                onClick={() => setCurrentPage('report')}
                                className={`${currentPage === 'report' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                            >
                                风险报告
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

// 首页组件
function HomePage({ setCurrentPage }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        税案洞察
                    </h1>
                    <p className="text-xl text-gray-600 mb-2">
                        税务裁判文书AI智能分析平台
                    </p>
                    <p className="text-lg text-gray-500 mb-8">
                        "从海量判决书中，用AI提炼行业税务风险规律"
                    </p>

                    <div className="flex justify-center gap-4 mb-12">
                        <button
                            onClick={() => setCurrentPage('upload')}
                            className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                        >
                            开始分析
                        </button>
                        <button
                            onClick={() => setCurrentPage('analysis')}
                            className="bg-white hover:bg-gray-50 text-primary font-bold py-3 px-6 rounded-lg border-2 border-primary transition duration-300"
                        >
                            查看案例库
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-4 gap-6 mt-12">
                    <div className="bg-white rounded-xl shadow-md p-6 text-center">
                        <div className="text-3xl mb-4">📊</div>
                        <h3 className="font-semibold text-gray-800 mb-2">批量解析</h3>
                        <p className="text-gray-600 text-sm">支持批量上传裁判文书，AI自动提取关键信息</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-md p-6 text-center">
                        <div className="text-3xl mb-4">🗄️</div>
                        <h3 className="font-semibold text-gray-800 mb-2">案例库</h3>
                        <p className="text-gray-600 text-sm">结构化存储案例数据，支持多维度查询</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-md p-6 text-center">
                        <div className="text-3xl mb-4">📈</div>
                        <h3 className="font-semibold text-gray-800 mb-2">实证分析</h3>
                        <p className="text-gray-600 text-sm">数据可视化展示，发现行业风险规律</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-md p-6 text-center">
                        <div className="text-3xl mb-4">📋</div>
                        <h3 className="font-semibold text-gray-800 mb-2">风险报告</h3>
                        <p className="text-gray-600 text-sm">按行业生成专业税务风险分析报告</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// 上传页面组件
function UploadPage() {
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [results, setResults] = useState([]);

    const handleFileChange = (e) => {
        const newFiles = Array.from(e.target.files);
        setFiles(prev => [...prev, ...newFiles]);
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        if (files.length === 0) return;

        setUploading(true);
        // 模拟处理过程
        setTimeout(() => {
            const mockResults = files.map((file, index) => ({
                fileName: file.name,
                status: 'success',
                caseId: `(2024)沪${1000 + index}行初${index + 1}号`,
                industry: ['制造业', '房地产', '零售业', '服务业'][index % 4],
                riskType: ['虚开发票', '隐匿收入', '虚增费用', '关联交易'][index % 4],
                result: ['败诉', '胜诉', '部分胜诉'][index % 3]
            }));
            setResults(mockResults);
            setUploading(false);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">上传裁判文书</h2>

                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <div className="text-4xl mb-4">📄</div>
                        <p className="text-gray-600 mb-4">拖拽或点击上传裁判文书（支持 doc/docx 格式）</p>
                        <input
                            type="file"
                            multiple
                            accept=".doc,.docx"
                            onChange={handleFileChange}
                            className="hidden"
                            id="file-upload"
                        />
                        <label
                            htmlFor="file-upload"
                            className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer transition duration-300"
                        >
                            选择文件
                        </label>
                    </div>
                </div>

                {files.length > 0 && (
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                        <h3 className="font-semibold text-gray-800 mb-4">已选择文件 ({files.length})</h3>
                        <div className="space-y-2">
                            {files.map((file, index) => (
                                <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                                    <span className="text-gray-700">{file.name}</span>
                                    <button
                                        onClick={() => removeFile(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        删除
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={handleUpload}
                            disabled={uploading}
                            className="mt-4 bg-primary hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition duration-300 disabled:opacity-50"
                        >
                            {uploading ? '处理中...' : '开始分析'}
                        </button>
                    </div>
                )}

                {results.length > 0 && (
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h3 className="font-semibold text-gray-800 mb-4">分析结果</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">文件名</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">案号</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">行业</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">风险类型</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">判决结果</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {results.map((result, index) => (
                                        <tr key={index}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.fileName}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{result.caseId}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{result.industry}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{result.riskType}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                    result.result === '败诉' ? 'bg-red-100 text-red-800' :
                                                    result.result === '胜诉' ? 'bg-green-100 text-green-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {result.result}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// 数据分析页面组件
function AnalysisPage() {
    const mockData = {
        industry: [
            { name: '制造业', value: 35 },
            { name: '房地产', value: 28 },
            { name: '零售业', value: 15 },
            { name: '服务业', value: 12 },
            { name: '其他', value: 10 }
        ],
        riskType: [
            { name: '虚开发票', value: 32 },
            { name: '隐匿收入', value: 25 },
            { name: '虚增费用', value: 18 },
            { name: '关联交易', value: 12 },
            { name: '滥用优惠', value: 8 },
            { name: '其他', value: 5 }
        ],
        stats: {
            totalCases: 156,
            industries: 8,
            lossRate: 68,
            avgAmount: 245
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">数据分析仪表板</h2>
                    <button className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300">
                        导出报告
                    </button>
                </div>

                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="text-sm text-gray-500">总案例数</div>
                        <div className="text-3xl font-bold text-primary">{mockData.stats.totalCases}</div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="text-sm text-gray-500">覆盖行业</div>
                        <div className="text-3xl font-bold text-primary">{mockData.stats.industries}</div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="text-sm text-gray-500">企业败诉率</div>
                        <div className="text-3xl font-bold text-red-600">{mockData.stats.lossRate}%</div>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <div className="text-sm text-gray-500">平均涉案金额</div>
                        <div className="text-3xl font-bold text-yellow-600">{mockData.stats.avgAmount}万</div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h3 className="font-semibold text-gray-800 mb-4">行业分布</h3>
                        <div className="space-y-3">
                            {mockData.industry.map((item, index) => (
                                <div key={index} className="flex items-center">
                                    <span className="w-16 text-sm text-gray-600">{item.name}</span>
                                    <div className="flex-1 mx-3 bg-gray-200 rounded-full h-4">
                                        <div
                                            className="bg-primary rounded-full h-4"
                                            style={{ width: `${item.value}%` }}
                                        ></div>
                                    </div>
                                    <span className="w-12 text-sm text-gray-600 text-right">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h3 className="font-semibold text-gray-800 mb-4">风险类型分布</h3>
                        <div className="space-y-3">
                            {mockData.riskType.map((item, index) => (
                                <div key={index} className="flex items-center">
                                    <span className="w-16 text-sm text-gray-600">{item.name}</span>
                                    <div className="flex-1 mx-3 bg-gray-200 rounded-full h-4">
                                        <div
                                            className="bg-red-500 rounded-full h-4"
                                            style={{ width: `${item.value}%` }}
                                        ></div>
                                    </div>
                                    <span className="w-12 text-sm text-gray-600 text-right">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// 风险报告页面组件
function ReportPage() {
    const [selectedIndustry, setSelectedIndustry] = useState('制造业');
    const industries = ['制造业', '房地产', '零售业', '服务业', '建筑业', '金融业'];

    const reportData = {
        '制造业': {
            caseCount: 56,
            regions: '上海、江苏、浙江等8个省市',
            timeSpan: '2020-2025年',
            topRisks: [
                { name: '虚开发票', percent: 32, desc: '主要集中在采购环节' },
                { name: '进项税额虚增', percent: 25, desc: '常见于原材料采购' },
                { name: '收入隐匿', percent: 18, desc: '现金收入未入账' }
            ],
            suggestions: [
                '建立供应商准入审核机制',
                '定期核查进项发票真实性',
                '完善收入确认内部控制'
            ]
        }
    };

    const currentReport = reportData[selectedIndustry] || reportData['制造业'];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">行业风险报告</h2>
                    <select
                        value={selectedIndustry}
                        onChange={(e) => setSelectedIndustry(e.target.value)}
                        className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        {industries.map(ind => (
                            <option key={ind} value={ind}>{ind}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-gray-900">{selectedIndustry}税务风险分析报告</h3>
                        <p className="text-gray-600 mt-2">基于 {currentReport.caseCount} 份裁判文书的实证分析</p>
                    </div>

                    <div className="mb-8">
                        <h4 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">一、行业概况</h4>
                        <div className="grid md:grid-cols-3 gap-4">
                            <div className="bg-gray-50 p-4 rounded">
                                <div className="text-sm text-gray-500">分析案例数量</div>
                                <div className="text-xl font-bold text-primary">{currentReport.caseCount}份</div>
                            </div>
                            <div className="bg-gray-50 p-4 rounded">
                                <div className="text-sm text-gray-500">涉及地区</div>
                                <div className="text-sm font-medium text-gray-700">{currentReport.regions}</div>
                            </div>
                            <div className="bg-gray-50 p-4 rounded">
                                <div className="text-sm text-gray-500">时间跨度</div>
                                <div className="text-sm font-medium text-gray-700">{currentReport.timeSpan}</div>
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h4 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">二、高发风险类型</h4>
                        <div className="space-y-4">
                            {currentReport.topRisks.map((risk, index) => (
                                <div key={index} className="flex items-start">
                                    <span className="flex-shrink-0 w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold mr-3">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <div className="font-medium text-gray-800">{risk.name}（{risk.percent}%）</div>
                                        <div className="text-gray-600 text-sm">{risk.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-8">
                        <h4 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">三、合规建议</h4>
                        <div className="space-y-3">
                            {currentReport.suggestions.map((suggestion, index) => (
                                <div key={index} className="flex items-start">
                                    <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm mr-3">✓</span>
                                    <span className="text-gray-700">{suggestion}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center gap-4 mt-8 pt-6 border-t">
                        <button className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition duration-300">
                            下载PDF报告
                        </button>
                        <button className="bg-white hover:bg-gray-50 text-primary font-bold py-2 px-6 rounded border-2 border-primary transition duration-300">
                            分享链接
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// 主应用组件
function App() {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage setCurrentPage={setCurrentPage} />;
            case 'upload':
                return <UploadPage />;
            case 'analysis':
                return <AnalysisPage />;
            case 'report':
                return <ReportPage />;
            default:
                return <HomePage setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
            {renderPage()}
        </div>
    );
}

// 渲染应用
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
