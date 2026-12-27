import Link from 'next/link';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { getSiteLang } from '@/lib/i18n-meta';

export default async function CrazyRepairPage() {
  const { lang } = await getSiteLang();
  const en = lang === 'en';
  const T = en ? {
    home: 'Home', crumb: 'Crazy Repair', tagline: 'Since 2007 · Weihai, China · Phone & Computer Repair',
    noVideo: 'Your browser does not support the video tag.',
    about: 'About Crazy Repair',
    p1: 'Crazy Repair (Crazy-repair) was founded in Huancui District, Weihai. It is a professional studio specialising in phone, computer, tablet and consumer-electronics repair. On the repair bench since 2007, we have served more than 100,000 customers.',
    p2: 'We repair nearly every brand you can think of — Apple, Samsung, Huawei, Xiaomi, OPPO, vivo, OnePlus, Honor, Google Pixel, Realme and more. Cracked iPhone screen, tired Samsung battery, or a MacBook that took a dive in water — bring it in and let us take a look.',
    p3: 'Our philosophy: diagnose first, tell the customer the real situation, quote a fair price, and let them decide whether to repair. No pushy upselling, no hidden problems — never "minor fault, major overhaul".',
    p4: 'All repairs are done on the spot (except special motherboard cases). Before repairing we explain clearly what the problem is, how we will fix it and the price — you decide if it is right for you. After the repair we test the device face to face so you take it home working. Simple and direct.',
    contact: 'Contact', wechat: 'WeChat', visit: 'Visit website', 
  } : {
    home: '首页', crumb: 'Crazy维修', tagline: '2007年至今 · 威海 · 手机电脑维修',
    noVideo: '您的浏览器不支持视频播放',
    about: '关于Crazy维修',
    p1: 'Crazy维修（Crazy-repair）成立于威海环翠区，是一家专注于手机、电脑、平板及各类数码产品维修的专业工作室。2007年至今奋斗在维修一线，累计服务超过10万+位客户。',
    p2: '我们修的设备覆盖你能想到的大部分品牌——Apple、Samsung、华为、小米、OPPO、vivo、OnePlus、荣耀、Google Pixel、Realme……不管你是iPhone屏幕碎了、三星电池不耐用了、还是MacBook进水了，拿来给我们看看。',
    p3: '先查问题，告诉客户真实情况，给出合理报价，修不修客户决定。绝不诱导消费，绝不隐瞒问题。不做那种"小病大修"的套路。',
    p4: '所有维修当面完成（特殊主板问题除外），修之前跟你说清楚问题在哪、怎么修、多少钱，你觉得合适再修。修完之后当面测试，确保功能正常再拿走。简单直接，不整虚的。',
    contact: '联系方式', wechat: '微信', visit: '访问官网 crazy-repair.com',
  };
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <div className="max-w-4xl mx-auto px-4 py-6">
        
        {/* 面包屑导航 */}
        <nav className="flex items-center gap-1 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-amber-700 transition-colors">{T.home}</Link>
          <ChevronRight size={14} />
          <span className="text-gray-800 font-medium">{T.crumb}</span>
        </nav>

        {/* 标题区域 - 居中 */}
        <div className="mb-6 text-center">
          <a 
            href="https://www.crazy-repair.com" 
            target="_blank" 
            rel="noopener"
            className="inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold text-gray-900 hover:text-amber-700 transition-colors group"
          >
            🔧 Crazy维修
            <ExternalLink size={20} className="opacity-40 group-hover:opacity-100 transition-opacity" />
          </a>
          <a href="https://www.crazy-repair.com" target="_blank" rel="noopener"
            className="block text-gray-500 mt-1 text-sm hover:text-amber-700 transition-colors leading-relaxed">
            {T.tagline}
          </a>
        </div>

        {/* 视频播放器 - 限制宽度不超出 */}
        <div className="bg-black rounded-xl overflow-hidden shadow-lg mb-8" style={{maxWidth:'580px', margin:'0 auto'}}>
          <video 
            controls poster="/videos/crazy-repair-poster.jpg" 
            playsInline
            className="w-full aspect-video"
            preload="metadata"
          >
            <source src="/videos/crazy-repair.mp4" type="video/mp4" />
            {T.noVideo}
          </video>
        </div>

        {/* Crazy维修介绍 */}
        <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{T.about}</h2>
          <div className="space-y-3 text-gray-700 leading-relaxed">
            <p>{T.p1}</p>
            <p>{T.p2}</p>
            <p><strong>{en ? 'Our philosophy: ' : '我们的理念：'}</strong>{T.p3}</p>
            <p>{T.p4}</p>
          </div>

          {/* 联系信息 */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-3">{T.contact}</h3>
            <div className="flex flex-col gap-2 text-sm">
              <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-50 text-green-800 rounded-lg">
                💚 {T.wechat} <span className="font-mono">{'crazy-repair'}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 text-red-800 rounded-lg">
                📧 QQ <span className="font-mono">{'994730969@qq.com'}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-800 rounded-lg">
                📧 Google <span className="font-mono">{'yuhaohao13@gmail.com'}</span>
              </div>
              <a href="https://www.crazy-repair.com" target="_blank" rel="noopener"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-50 text-amber-800 rounded-lg hover:bg-amber-100 transition-colors">
                🌐 {T.visit} <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
