// 部署成功后把本次推送改动的页面提交给 IndexNow（Bing、Yandex、Naver、Seznam 等共享，Google 不参与）。
// 用法：node .github/scripts/indexnow.mjs <before-sha> <after-sha>
// - 只改了文档：提交改动（含删除）的 .md 对应的页面
// - 改了 docs/.vitepress（配置、主题、组件）或拿不到上一次提交：所有页面都可能变了，提交线上 sitemap.txt 的全部地址
// - 只改了图片等静态资源或文档以外的文件：不提交
import { execFileSync } from 'node:child_process'

const SITE = 'https://mcmai.moev.cc'
// 密钥文件在 docs/public/<KEY>.txt，内容就是密钥本身；换密钥时两处一起改
const KEY = '425054e86d2a2164bd5828eff88a7c1a'
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const [before = '', after = 'HEAD'] = process.argv.slice(2)

/** 和 docs/.vitepress/site-url.ts 的 publicPath 一致 */
function publicPath(relativePath) {
  if (relativePath === 'index.md') return '/'
  if (relativePath.endsWith('/index.md')) return `/${relativePath.slice(0, -'index.md'.length)}`
  return `/${relativePath.replace(/\.md$/, '.html')}`
}

function changedFiles() {
  if (!before || /^0+$/.test(before)) return null
  try {
    const out = execFileSync('git', ['diff', '--no-renames', '--name-only', '-z', before, after, '--', 'docs'], { encoding: 'utf8' })
    return out.split('\0').filter(Boolean)
  } catch {
    return null // 强推等情况下上一次提交已不存在
  }
}

async function allUrls() {
  const res = await fetch(`${SITE}/sitemap.txt`)
  if (!res.ok) throw new Error(`sitemap.txt HTTP ${res.status}`)
  return (await res.text()).split('\n').map((line) => line.trim()).filter(Boolean)
}

const files = changedFiles()
// --no-renames 将改名表示为删除和新增，全站提交时也要保留旧 URL。
const changedPages = (files ?? [])
  .filter((file) => file.endsWith('.md') && !file.startsWith('docs/.vitepress/') && !file.startsWith('docs/public/'))
  .map((file) => publicPath(file.slice('docs/'.length)).split('/').map(encodeURIComponent).join('/'))
const urls = new Set(changedPages.map((path) => SITE + path))
if (!files || files.some((file) => file.startsWith('docs/.vitepress/'))) {
  console.log(files ? '主题或配置有改动，提交全部页面' : '没有可比较的上一次提交，提交全部页面')
  for (const url of await allUrls()) urls.add(url)
}

if (!urls.size) {
  console.log('没有页面改动，跳过')
  process.exit(0)
}

console.log(`提交 ${urls.size} 个地址：\n${[...urls].join('\n')}`)
const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: [...urls],
  }),
})
console.log(`IndexNow 响应：HTTP ${res.status} ${await res.text()}`)
// 200 已接收，202 已接收但密钥待验证（首次提交常见）
if (res.status !== 200 && res.status !== 202) process.exit(1)
