/**
 * Bing / Yandex IndexNow 一键主动推送脚本
 * 用法：部署上线并替换 SITE_HOST 后执行 `npm run indexnow`
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE_HOST = process.env.SITE_HOST || 'nodebench.example.com';
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'nodebench2027indexnowkey8f9a1c3e';
const DIST_DIR = path.resolve(process.cwd(), 'dist');

function collectHtmlUrls(dir, base = '') {
  const urls = [];
  if (!fs.existsSync(dir)) return urls;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.posix.join(base, entry.name);
    if (entry.isDirectory()) {
      if (rel === 'go' || rel.startsWith('go/')) continue; // 跳过 302 外链目录
      urls.push(...collectHtmlUrls(full, rel));
    } else if (entry.name === 'index.html') {
      const route = base ? `/${base}/` : '/';
      urls.push(`https://${SITE_HOST}${route}`);
    }
  }
  return urls;
}

const urlList = collectHtmlUrls(DIST_DIR);
if (urlList.length === 0) {
  console.error('未找到 dist 构建产物，请先运行 npm run build');
  process.exit(1);
}

const payload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
  urlList,
};

console.log(`准备向 Bing IndexNow 推送 ${urlList.length} 个 URL...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow 响应状态: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
