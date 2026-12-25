#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, v];
  }),
);

const side = args.side === 'black' ? 'black' : 'white';
const id = args.id;

if (!id || !/^[a-z0-9-]+$/.test(id)) {
  console.error('Cách dùng: npm run new:opening -- --side=white|black --id=ten-khai-cuoc');
  process.exit(1);
}

const dir = path.resolve(process.cwd(), 'src/content/openings', side, id);
if (fs.existsSync(dir)) {
  console.error(`Thư mục đã tồn tại: ${dir}`);
  process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });

fs.writeFileSync(
  path.join(dir, 'unit-01-foundation.ts'),
  `import type { OpeningUnit } from '@models/opening.types';

export const unit01Foundation: OpeningUnit = {
  id: '${id}-${side === 'white' ? 'w' : 'b'}-u1',
  title: 'Chương 1: Nền tảng & Ý tưởng cốt lõi',
  subtitle: 'Các nước đi khởi đầu và mục tiêu chiến lược',
  variations: [],
};
`,
);

fs.writeFileSync(
  path.join(dir, 'index.ts'),
  `import type { OpeningPack } from '@models/opening.types';
import { unit01Foundation } from './unit-01-foundation';

export const openingPack: OpeningPack = {
  id: '${id}-${side}',
  side: '${side}',
  name: '${id}',
  eco: 'A00',
  tagline: 'Mô tả ngắn về khai cuộc này',
  units: [unit01Foundation],
};

export default openingPack;
`,
);

console.log(`Đã tạo khung khai cuộc tại: ${dir}`);
console.log(`Bước tiếp theo: đăng ký 1 mục mới trong src/content/openings/registry.ts rồi chạy npm run verify.`);
