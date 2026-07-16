import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <p className="text-6xl font-bold text-accent/20 mb-4">404</p>
      <h1 className="text-2xl font-bold text-accent mb-2">页面不存在</h1>
      <p className="text-muted mb-8">该链接可能已失效，或地址输入有误。</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-full bg-accent text-white text-sm font-sans hover:opacity-90 transition-opacity"
        >
          返回首页
        </Link>
        <Link
          to="/search"
          className="px-5 py-2.5 rounded-full border border-border text-sm font-sans text-muted hover:text-accent transition-colors"
        >
          搜索内容
        </Link>
      </div>
    </div>
  );
}
