import { bookmarkletCopy, type BookmarkletPlatform } from './theme/components/bookmarklet-guide-copy'
import { guideCopy, type GuideLocale } from './theme/components/cn-net-ios-copy'
import { platformCopy, type ProxyPlatform } from './theme/components/cn-net-platform-copy'

const textLabels: Record<GuideLocale, string> = {
  zh: '查看完整文字步骤',
  'zh-TW': '查看完整文字步驟',
  en: 'Read all steps',
  ja: 'すべての手順をテキストで読む',
}

export function tutorialText(source: string, path: string, format: 'html' | 'markdown') {
  const tutorial = /^(?:(zh-TW|en|ja)\/)?guide\/(?:cn-net-update|bookmarklet-update)\.md$/.exec(path)
  if (!tutorial) return source
  const locale = (tutorial[1] || 'zh') as GuideLocale

  function render(tag: string, steps: typeof guideCopy.zh.steps, reminders: string[]) {
    const list = steps.map(({ title, description, notes }, index) => [
      `${index + 1}. **${title}** — ${description}`,
      ...notes.map((note) => `   - ${note}`),
    ].join('\n')).join('\n\n')
    const text = [list, ...reminders].join('\n\n')
    return format === 'html' ? `${tag}\n\n::: details ${textLabels[locale]}\n${text}\n:::` : text
  }

  const bookmark = bookmarkletCopy[locale]
  const ios = guideCopy[locale]
  const expanded = source
    .replace(/^<BookmarkletGuide platform="(desktop|ios|android)" \/>$/gm,
      (tag, platform: BookmarkletPlatform) => render(tag, bookmark[platform], [bookmark.caption]))
    .replace(/^<CnNetIosGuide \/>$/gm, (tag) => render(tag, ios.steps, [ios.realDevice, ios.check]))
    .replace(/^<CnNetProxyGuide platform="(android|windows|macos)" \/>$/gm, (tag, platform: ProxyPlatform) => {
      const guide = platformCopy[locale][platform]
      return render(tag, guide.steps, [guide.restore])
    })
  if (format === 'html') return expanded
  // 操作结果已有正文说明。纯文本导出省略演示动画及组件导入。
  return expanded.replace(/^<script setup>\n[\s\S]*?^<\/script>\n\n/gm, '').replace(/^<UploaderProgressDemo \/>\n\n/gm, '')
}
