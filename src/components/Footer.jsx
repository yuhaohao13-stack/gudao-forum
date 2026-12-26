'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'

export default function Footer() {
  const { t, lang } = useLanguage()
  const ln = (path) => (lang === 'en' ? (path === '/' ? '/en' : '/en' + path) : path)
  const year = new Date().getFullYear()
  return (
    <footer className="mt-auto py-10 bg-white border-t border-[#f0f0f0]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="pb-6 border-b border-[#f5f5f0]" style={{display:'flex',flexDirection:'row',gap:'2rem',alignItems:'flex-start',flexWrap:'wrap'}}>

          {/* 第一列：关于古道论坛  - 品牌+介绍+导航+版权 */}
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontSize:'13px',fontWeight:700,color:'#555',marginBottom:'4px'}}>{t('site.name')}</div>
            <div style={{fontSize:'11px',color:'#aaa',fontStyle:'italic',marginBottom:'8px'}}>{t('footer.tagline')}</div>
            <div style={{fontSize:'11px',color:'#bbb',lineHeight:1.6,marginBottom:'10px'}}>
              {t('footer.about')}
            </div>

            <div style={{fontSize:'10px',color:'#ccc',lineHeight:1.5}}>
              <div>{t('footer.copyright').replace('{year}', String(year))}</div>
              <div style={{color:'#ddd'}}>{t('footer.disclaimer')}</div>
            </div>
          </div>

          {/* 第二列：快速链接 */}
          <div style={{flex:1,minWidth:140}}>
            <div style={{fontSize:'12px',fontWeight:600,color:'#888',marginBottom:'8px'}}>{t('footer.quick_links')}</div>
            <div style={{display:'flex',flexDirection:'column',gap:'5px',fontSize:'11px'}}>
              <Link href={ln('/rules')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.rules')}</Link>
              <Link href={ln('/lottery/upgrade')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.points')}</Link>
              <Link href={ln('/board')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.boards')}</Link>
              <Link href={ln('/chat')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.chat')}</Link>
              <Link href={ln('/search')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.search')}</Link>
              <Link href={ln('/register')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.register')}</Link>
              <Link href={ln('/crazy-repair')} style={{color:'#aaa',textDecoration:'none'}}>{t('footer.crazy')}</Link>
              <a href="https://v.douyin.com/NvUr5C82ZDM/" target="_blank" rel="noopener noreferrer" style={{color:'#aaa',textDecoration:'none'}}>{t('footer.douyin')}</a>
              <a href="https://www.youtube.com/@crazyrepairsg" target="_blank" rel="noopener noreferrer" style={{color:'#aaa',textDecoration:'none'}}>{t('footer.youtube')}</a>
            </div>
          </div>

          {/* 第三列：联系方式 */}
          <div style={{flex:1,minWidth:160}}>
            <div style={{fontSize:'12px',fontWeight:600,color:'#888',marginBottom:'8px'}}>{t('footer.contact')}</div>
            <div style={{display:'flex',flexDirection:'column',gap:'5px',fontSize:'11px',color:'#aaa'}}>
              <div>994730969@qq.com</div>
              <div>{t('footer.wechat')}</div>
              <div><a href="https://wa.me/6586208789" target="_blank" rel="noopener noreferrer" style={{color:'#b45309',textDecoration:'none'}}>WhatsApp: +65 8620 8789</a></div>
              <div>yuhaohao13@gmail.com</div>
              <div style={{color:'#ccc',marginTop:'6px',paddingTop:'6px',borderTop:'1px solid #f0f0f0'}}>{t('footer.hours')}</div>
            </div>
            <div style={{marginTop:'8px'}}>
              <Link href={ln('/register')} style={{display:'inline-block',fontSize:'11px',fontWeight:500,padding:'4px 10px',borderRadius:'6px',backgroundColor:'#b45309',color:'#fff',textDecoration:'none'}}>
                {t('footer.register')}
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
