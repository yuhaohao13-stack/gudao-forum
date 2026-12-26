import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: {
    absolute: '新赤脚医生手册 · 在线阅读（780页） | 古道论坛',
  },
  description:
    '《新赤脚医生手册》在线全文阅读，共780页，涵盖常见病诊治、针灸、草药与急救知识，1970年代经典民间医疗手册。',
  keywords:
    '新赤脚医生手册,赤脚医生手册,在线阅读,民间医疗手册,针灸,草药,常见病诊治,古道论坛',
  alternates: {
    canonical: 'https://www.gudaoforum.com/books/doctor',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/books/doctor')
}

export default function DoctorBookLayout({ children }) {
  return children
}
