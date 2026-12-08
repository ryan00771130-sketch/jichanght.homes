/**
 * 构建产物 dist/ 自动化 SEO + GEO 门禁检查脚本
 * 用法：npm run seo-gate（上线前加 STRICT_DOMAIN=1 校验正式域名）
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const STRICT_DOMAIN = process.env.STRICT_DOMAIN === '1';

const errors = [];
const warnings = [];

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('❌ dist/ 目录不存在，请先运行 npm run build');
  process.exit(1);
}

// 1. 检查 404.html 必须 noindex 且无 canonical
const html404 = fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8');
if (!html404.includes('noindex')) errors.push('P0: dist/404.html 缺少 noindex 指令');
if (html404.includes('rel="canonical"')) errors.push('P0: dist/404.html 不应包含 rel="canonical"');

// 2. 检查 sitemap-0.xml：无 /go/、无 /404、必须含 lastmod
const sitemapPath = path.join(DIST_DIR, 'sitemap-0.xml');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
if (sitemapXml.includes('/go/')) errors.push('P1: sitemap-0.xml 包含 /go/ 跳转页');
if (sitemapXml.includes('/404')) errors.push('P1: sitemap-0.xml 包含 /404 页面');
if (!sitemapXml.includes('<lastmod>')) errors.push('P1: sitemap-0.xml 缺少 <lastmod> 字段');

// 3. 检查 IndexNow key 文件一致性
const indexNowKey = 'nodebench2027indexnowkey8f9a1c3e';
const keyFile = path.join(DIST_DIR, `${indexNowKey}.txt`);
if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, 'utf8').trim() !== indexNowKey) {
  errors.push('P1: IndexNow key 文件缺失或内容不匹配');
}

// 4. 遍历全部非 /go/、非 404 HTML 检查 title/desc 唯一性与 Bing 长度规范、H1、og:image、canonical、sitemap 完整性
const allHtml = walkHtml(DIST_DIR);
const seenTitles = new Map();
const seenDescs = new Map();
const sitemapLocs = new Set(
  [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
);
let placeholderFound = false;

for (const file of allHtml) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  if (rel.startsWith('go/') || rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch) {
    errors.push(`P0: ${rel} 缺少 <title>`);
  } else {
    const t = titleMatch[1];
    if (seenTitles.has(t)) errors.push(`P0: 重复 <title> "${t}" (${rel} 与 ${seenTitles.get(t)})`);
    seenTitles.set(t, rel);
    if (t.length < 40 || t.length > 62) {
      errors.push(`P1(Bing): ${rel} <title> 长度 ${t.length} 不在 40–62 区间`);
    }
  }

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  if (!descMatch) {
    errors.push(`P0: ${rel} 缺少 meta description`);
  } else {
    const d = descMatch[1];
    if (seenDescs.has(d)) errors.push(`P0: 重复 meta description (${rel} 与 ${seenDescs.get(d)})`);
    seenDescs.set(d, rel);
    if (d.length < 120 || d.length > 160) {
      errors.push(`P1(Bing): ${rel} meta description 长度 ${d.length} 不在 120–160 区间`);
    }
  }

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) errors.push(`P0: ${rel} <h1> 数量异常 (${h1Count})`);

  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonMatch) {
    errors.push(`P0: ${rel} 缺少 canonical`);
  } else if (!sitemapLocs.has(canonMatch[1])) {
    errors.push(`P1(Bing): sitemap-0.xml 缺少重要页面 ${canonMatch[1]}`);
  }

  if (!html.includes('property="og:image"')) errors.push(`P1: ${rel} 缺少 og:image`);
  if (html.includes('nodebench.example.com') || html.includes('REPLACE_WITH_BING')) {
    placeholderFound = true;
  }
}

if (placeholderFound) {
  const msg = '上线前提醒：dist/ 中仍含占位域名 nodebench.example.com 或 Bing 验证码占位符（待绑定正式域名后替换）';
  if (STRICT_DOMAIN) errors.push(`P0: ${msg}`);
  else warnings.push(msg);
}

console.log(`✅ 已扫描 ${allHtml.length} 个 dist/ HTML 文件`);
if (warnings.length > 0) {
  console.log('\n⚠️  Warnings:');
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length > 0) {
  console.error('\n❌ SEO Gate FAILED:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log('\n🎉 SEO Gate PASSED (0 errors)');
