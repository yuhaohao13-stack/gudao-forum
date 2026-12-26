import { localizeMetadata } from '@/lib/i18n-meta'
const zhMeta = {
  title: 'AI 智能工具箱 | DeepSeek V4 & Gemini 3.6 Flash 在线对话',
  description: '古道论坛AI智能工具箱，免费在线使用DeepSeek V4 Flash深度推理模型和Gemini 3.6 Flash快速响应模型。AI聊天、代码编写、创意写作、多轮对话，黄金会员100次/钻石会员1000次。',
  keywords: 'AI工具箱,DeepSeek V4,深度推理,Gemini 3.6 Flash,AI聊天,在线AI,免费AI,古道论坛,人工智能,AI对话,代码生成,AI模型对比,AI工具在线',
  openGraph: {
    title: 'AI 智能工具箱 — 古道论坛',
    description: 'DeepSeek V4 Flash 深度推理 + Gemini 3.6 Flash 极速响应，免费在线AI对话，支持代码编写、创意写作与多轮深度对话。',
  },
}

export async function generateMetadata() {
  return localizeMetadata(zhMeta, '/ai-tools')
}

export default function AiToolsLayout({ children }) {
  return children
}
